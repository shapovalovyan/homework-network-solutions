import { useTicketsDataLoading } from "./useTicketsDataLoading";
import {
  STATUS_LABELS,
  STATUS_COLORS,
  PRIORITY_LABELS,
  PRIORITY_COLORS,
} from "./ticketConstants";
import Loader from "../../UI/Loader";
import IconButton from "../../UI/IconButton";
import { DeleteIcon } from "./DeleteIcon";
import { StatusSelect } from "./StatusSelect";
import TicketFilters from "./TicketFilters";
import Pagination from "./Pagination";

function TicketsList() {
  const {
    tickets,
    loading,
    error,
    page,
    pages,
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
  } = useTicketsDataLoading();
  const formatDateTime = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString + "Z"); // интерпретируем как UTC
    return date.toLocaleString("ru-RU", {
      timeZone: "Europe/Moscow",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };
  if (loading) return <Loader />;
  if (error)
    return (
      <div className="py-10 text-center text-[var(--colors-text)] opacity-80">
        Ошибка: {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-[var(--colors-bg)] text-[var(--colors-text)] transition-colors duration-200 px-5 py-4">
      <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:flex-wrap sm:items-end">
        <div className="flex-1 min-w-[200px]">
          <input
            className="w-full p-2 text-sm bg-[var(--colors-input-bg)] text-[var(--colors-text)] border border-[var(--colors-border)] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 placeholder:text-[var(--colors-text)] placeholder:opacity-60"
            type="text"
            placeholder="Поиск по названию или описанию"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <TicketFilters
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          sortBy={sortBy}
          onStatusChange={setStatusFilter}
          onPriorityChange={setPriorityFilter}
          onSortChange={setSortBy}
        />
      </div>

      {tickets.length === 0 ? (
        <p className="text-center text-[var(--colors-text)] opacity-60">
          Нет заявок, соответствующих фильтрам
        </p>
      ) : (
        <>
          <ul className="space-y-3">
            {tickets.map((ticket) => (
              <li
                key={ticket.id}
                className="p-4 bg-[var(--colors-ui-base)] shadow-[var(--shadow)] rounded-md cursor-pointer transition-all duration-200 hover:shadow-lg border border-[var(--colors-border)]"
                onClick={() => handleSelect(ticket.id)}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-[var(--colors-text)]">
                      {ticket.title}
                    </h3>
                    <p className="text-sm text-[var(--colors-text)] opacity-70">
                      {ticket.description || "—"}
                    </p>
                    {/* Блок с датами */}
                    <div className="mt-1 text-xs text-[var(--colors-text)] opacity-50 space-y-0.5">
                      <div>Создана: {formatDateTime(ticket.created_at)}</div>
                      {ticket.updated_at &&
                        ticket.updated_at !== ticket.created_at && (
                          <div>
                            Обновлена: {formatDateTime(ticket.updated_at)}
                          </div>
                        )}
                    </div>
                  </div>
                  <div
                    className="flex flex-wrap items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        STATUS_COLORS[ticket.status]
                      }`}
                    >
                      {STATUS_LABELS[ticket.status]}
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        PRIORITY_COLORS[ticket.priority]
                      }`}
                    >
                      {PRIORITY_LABELS[ticket.priority]}
                    </span>

                    <StatusSelect
                      value={ticket.status}
                      onChange={(e) =>
                        handleStatusChange(ticket.id, e.target.value)
                      }
                      disabled={ticket.status === "done"}
                    />

                    {isAuthenticated && (
                      <IconButton
                        variant="danger"
                        onClick={() => handleDelete(ticket.id)}
                        disabled={ticket.status === "done"}
                      >
                        <DeleteIcon />
                      </IconButton>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <Pagination page={page} pages={pages} goToPage={goToPage} />
        </>
      )}
    </div>
  );
}

export default TicketsList;
