import { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTickets,
  deleteTicket,
  updateTicketStatus,
  setPage,
  selectAllTickets,
} from "./ticketsSlice";
import { selectTicket } from "../ticketDetails/ticketDetailsSlice";

export const useTicketsDataLoading = () => {
  const dispatch = useDispatch();

  // Селекторы
  const tickets = useSelector(selectAllTickets);
  const { loading, error, page, size, pages } = useSelector(
    (state) => state.tickets
  );
  const { isAuthenticated } = useSelector((state) => state.auth);

  // Фильтры и сортировка
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("created_at");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Загрузка данных при изменении параметров
  useEffect(() => {
    const params = {
      status: statusFilter !== "all" ? statusFilter : undefined,
      priority: priorityFilter !== "all" ? priorityFilter : undefined,
      search: debouncedSearch || undefined,
      sort_by: sortBy,
      order: "desc",
      page,
      size,
    };
    dispatch(fetchTickets(params));
  }, [
    statusFilter,
    priorityFilter,
    debouncedSearch,
    sortBy,
    page,
    size,
    dispatch,
  ]);

  // Обработчик удаления
  const handleDelete = useCallback(
    (id) => {
      if (window.confirm("Вы уверены, что хотите удалить заявку?")) {
        dispatch(deleteTicket(id)).then(() => {
          dispatch(setPage(1));
          dispatch(
            fetchTickets({
              status: statusFilter !== "all" ? statusFilter : undefined,
              priority: priorityFilter !== "all" ? priorityFilter : undefined,
              search: debouncedSearch || undefined,
              sort_by: sortBy,
              order: "desc",
              page: 1,
              size,
            })
          );
        });
      }
    },
    [dispatch, statusFilter, priorityFilter, debouncedSearch, sortBy, size]
  );

  // Обработчик изменения статуса
  const handleStatusChange = useCallback(
    (id, newStatus) => {
      dispatch(updateTicketStatus({ id, status: newStatus })).then(() => {
        dispatch(
          fetchTickets({
            status: statusFilter !== "all" ? statusFilter : undefined,
            priority: priorityFilter !== "all" ? priorityFilter : undefined,
            search: debouncedSearch || undefined,
            sort_by: sortBy,
            order: "desc",
            page,
            size,
          })
        );
      });
    },
    [
      dispatch,
      statusFilter,
      priorityFilter,
      debouncedSearch,
      sortBy,
      page,
      size,
    ]
  );

  // Обработчик выбора тикета (показ деталей)
  const handleSelect = useCallback(
    (id) => {
      dispatch(selectTicket(id));
    },
    [dispatch]
  );

  // Переход на страницу
  const goToPage = useCallback(
    (newPage) => {
      if (newPage >= 1 && newPage <= pages) {
        dispatch(setPage(newPage));
      }
    },
    [dispatch, pages]
  );

  // Возвращаем все необходимые данные и функции
  return {
    tickets,
    loading,
    error,
    page,
    pages,
    size,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    sortBy,
    setSortBy,
    searchTerm,
    setSearchTerm,
    isAuthenticated,
    handleDelete,
    handleStatusChange,
    handleSelect,
    goToPage,
  };
};
