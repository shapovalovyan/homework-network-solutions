// src/features/ticketList/AddTicketForm.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTicket } from "./ticketsSlice";
import { PrioritySelect } from "./PrioritySelect";

function AddTicketForm({ onClose }) {
  const dispatch = useDispatch();
  const [newTicket, setNewTicket] = useState({
    title: "",
    description: "",
    priority: "normal",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTicket.title.trim()) return;
    dispatch(addTicket(newTicket));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 dark:bg-opacity-70">
      <div className="w-full max-w-md p-6 mx-4 bg-white rounded-lg shadow-xl dark:bg-gray-800">
        <h2 className="mb-4 text-xl font-bold text-center text-gray-900 dark:text-white">
          Создание заявки
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                Название
              </label>
              <input
                className="p-2 text-sm text-gray-900 placeholder-gray-400 bg-white border border-gray-300 rounded-md dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                type="text"
                placeholder="Краткое описание проблемы"
                value={newTicket.title}
                onChange={(e) =>
                  setNewTicket({ ...newTicket, title: e.target.value })
                }
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                Описание
              </label>
              <textarea
                className="p-2 text-sm text-gray-900 placeholder-gray-400 bg-white border border-gray-300 rounded-md dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                rows="3"
                placeholder="Подробности заявки"
                value={newTicket.description}
                onChange={(e) =>
                  setNewTicket({ ...newTicket, description: e.target.value })
                }
              />
            </div>
            <div className="flex flex-col">
              <label className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                Приоритет
              </label>
              <PrioritySelect
                value={newTicket.priority}
                onChange={(e) =>
                  setNewTicket({ ...newTicket, priority: e.target.value })
                }
                className="w-full p-2 text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              className="px-4 py-2 text-sm text-gray-700 transition-colors bg-gray-200 rounded-md dark:text-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500"
              onClick={onClose}
            >
              Отмена
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm text-white transition-colors bg-blue-600 rounded-md dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600"
            >
              Создать
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTicketForm;
