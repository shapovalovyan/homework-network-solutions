// src/features/ticketList/TicketFilters.jsx
function TicketFilters({
  statusFilter,
  priorityFilter,
  sortBy,
  onStatusChange,
  onPriorityChange,
  onSortChange,
}) {
  return (
    <>
      {/* Фильтр по статусу */}
      <div className="flex flex-col">
        <label className="mb-1 text-sm font-medium text-[var(--colors-text)] opacity-80">
          Статус
        </label>
        <select
          className="p-2 text-sm bg-[var(--colors-input-bg)] text-[var(--colors-text)] border border-[var(--colors-border)] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="all">Все статусы</option>
          <option value="new">Новые</option>
          <option value="in_progress">В работе</option>
          <option value="done">Завершённые</option>
        </select>
      </div>

      {/* Фильтр по приоритету */}
      <div className="flex flex-col">
        <label className="mb-1 text-sm font-medium text-[var(--colors-text)] opacity-80">
          Приоритет
        </label>
        <select
          className="p-2 text-sm bg-[var(--colors-input-bg)] text-[var(--colors-text)] border border-[var(--colors-border)] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          value={priorityFilter}
          onChange={(e) => onPriorityChange(e.target.value)}
        >
          <option value="all">Все приоритеты</option>
          <option value="low">Низкий</option>
          <option value="normal">Средний</option>
          <option value="high">Высокий</option>
        </select>
      </div>

      {/* Кнопки сортировки */}
      <div className="flex flex-col">
        <span className="mb-1 text-sm font-medium text-[var(--colors-text)] opacity-80">
          Сортировка
        </span>
        <div className="flex gap-2">
          <button
            className={`px-4 py-1.5 text-sm font-medium rounded-md border border-[var(--colors-border)] transition-colors duration-200 ${
              sortBy === "created_at"
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-[var(--colors-ui-base)] text-[var(--colors-text)] hover:bg-[var(--colors-border)]"
            }`}
            onClick={() => onSortChange("created_at")}
          >
            По дате
          </button>
          <button
            className={`px-4 py-1.5 text-sm font-medium rounded-md border border-[var(--colors-border)] transition-colors duration-200 ${
              sortBy === "priority"
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-[var(--colors-ui-base)] text-[var(--colors-text)] hover:bg-[var(--colors-border)]"
            }`}
            onClick={() => onSortChange("priority")}
          >
            По приоритету
          </button>
        </div>
      </div>
    </>
  );
}

export default TicketFilters;
