import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearSelected } from "./ticketDetailsSlice";
import { selectTicketById, updateTicket } from "../ticketList/ticketsSlice";
import IconButton from "../../UI/IconButton";
import {
  STATUS_LABELS,
  PRIORITY_LABELS,
  PRIORITY_OPTIONS,
} from "../ticketList/ticketConstants";

function SelectedTicketDetails() {
  const dispatch = useDispatch();
  const selectedId = useSelector((state) => state.todoDetails.selectedId);
  const ticket = useSelector((state) => selectTicketById(state, selectedId));

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("normal");

  // // Вычисляем, была ли заявка отредактирована
  // const createdAt = new Date(ticket.created_at + "Z");
  // const updatedAt = new Date(ticket.updated_at + "Z");
  // const isEdited = updatedAt.getTime() > createdAt.getTime() + 1000;

  // При открытии деталей заполняем форму текущими данными
  useEffect(() => {
    if (ticket) {
      setTitle(ticket.title);
      setDescription(ticket.description || "");
      setPriority(ticket.priority);
    }
  }, [ticket]);

  const handleSave = () => {
    dispatch(
      updateTicket({
        id: ticket.id,
        title,
        description: description || null,
        priority,
      })
    )
      .unwrap()
      .then(() => {
        setIsEditing(false);
        // Можно обновить список, если требуется (но адаптер уже обновит)
      })
      .catch((err) => console.error("Ошибка обновления:", err));
  };

  if (!ticket || !ticket.created_at) return null;

  const isDone = ticket.status === "done";

  return (
    <div className="fixed top-0 right-0 z-40 h-full p-4 overflow-y-auto bg-white border-l border-gray-200 shadow-lg w-80 dark:bg-gray-800 dark:border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <h2 className="text-xl font-bold">Детали заявки</h2>
        <IconButton onClick={() => dispatch(clearSelected())}>
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </IconButton>
      </div>

      {isEditing && !isDone ? (
        // Режим редактирования
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium">Название</label>
            <input
              className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              minLength={3}
              maxLength={120}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Описание</label>
            <textarea
              className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={1000}
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Приоритет</label>
            <select
              className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              {PRIORITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2 mt-4">
            <button
              className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
              onClick={handleSave}
            >
              Сохранить
            </button>
            <button
              className="px-4 py-2 text-gray-800 bg-gray-300 rounded hover:bg-gray-400 dark:bg-gray-600 dark:text-white"
              onClick={() => setIsEditing(false)}
            >
              Отмена
            </button>
          </div>
        </div>
      ) : (
        // Режим просмотра
        <>
          <div className="space-y-2">
            <p>
              <span className="font-medium">Название:</span> {ticket.title}
            </p>
            <p>
              <span className="font-medium">Описание:</span>{" "}
              {ticket.description || "—"}
            </p>
            <p>
              <span className="font-medium">Статус:</span>{" "}
              {STATUS_LABELS[ticket.status]}
            </p>
            <p>
              <span className="font-medium">Приоритет:</span>{" "}
              {PRIORITY_LABELS[ticket.priority]}
            </p>
            <p>
              <span className="font-medium">Дата создания:</span>{" "}
              {new Date(ticket.created_at + "Z").toLocaleString("ru-RU", {
                timeZone: "Europe/Moscow",
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
              })}
            </p>
            {ticket.updated_at && ticket.updated_at !== ticket.created_at && (
              <p>
                <span className="font-medium">Отредактировано:</span>{" "}
                {new Date(ticket.updated_at + "Z").toLocaleString("ru-RU", {
                  timeZone: "Europe/Moscow",
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                  hour12: false,
                })}
              </p>
            )}
            <p>
              <span className="font-medium">ID:</span> {ticket.id}
            </p>
          </div>
          {!isDone && (
            <button
              className="px-4 py-2 mt-4 text-white bg-blue-500 rounded hover:bg-blue-600"
              onClick={() => setIsEditing(true)}
            >
              Редактировать
            </button>
          )}
          {isDone && (
            <p className="mt-4 text-sm text-red-500">
              Заявка завершена, редактирование недоступно
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default SelectedTicketDetails;
