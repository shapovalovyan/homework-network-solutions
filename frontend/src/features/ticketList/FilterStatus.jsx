function Status({ statusFilter, onStatusChange }) {
  return (
    <>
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
    </>
  );
}

export default Status;
