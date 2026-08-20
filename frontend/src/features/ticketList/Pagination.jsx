// src/features/ticketList/Pagination.jsx
function Pagination({ page, pages, goToPage }) {
  if (pages <= 1) return null;

  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= pages; i++) {
      if (i === 1 || i === pages || (i >= page - delta && i <= page + delta)) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push("...");
        }
      }
      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="flex items-center justify-between px-4 py-3 mt-6 border-t border-[var(--colors-border)]">
      <div className="flex justify-between flex-1 sm:hidden">
        <button
          className="px-3 py-1 text-sm bg-[var(--colors-ui-base)] text-[var(--colors-text)] border border-[var(--colors-border)] rounded-md hover:bg-[var(--colors-border)] transition-colors duration-200 disabled:opacity-40"
          onClick={() => goToPage(page - 1)}
          disabled={page <= 1}
        >
          Назад
        </button>
        <button
          className="px-3 py-1 text-sm bg-[var(--colors-ui-base)] text-[var(--colors-text)] border border-[var(--colors-border)] rounded-md hover:bg-[var(--colors-border)] transition-colors duration-200 disabled:opacity-40"
          onClick={() => goToPage(page + 1)}
          disabled={page >= pages}
        >
          Вперёд
        </button>
      </div>

      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-[var(--colors-text)] opacity-80">
            Страница <span className="font-medium">{page}</span> из{" "}
            <span className="font-medium">{pages}</span>
          </p>
        </div>
        <nav
          className="inline-flex -space-x-px rounded-md shadow-sm"
          aria-label="Pagination"
        >
          <button
            className="px-3 py-1 text-sm bg-[var(--colors-ui-base)] text-[var(--colors-text)] border border-[var(--colors-border)] rounded-l-md hover:bg-[var(--colors-border)] transition-colors duration-200 disabled:opacity-40"
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1}
          >
            ←
          </button>

          {visiblePages.map((item, index) =>
            item === "..." ? (
              <span
                key={`dots-${index}`}
                className="px-3 py-1 text-sm text-[var(--colors-text)] opacity-60 border border-[var(--colors-border)]"
              >
                …
              </span>
            ) : (
              <button
                key={item}
                className={`px-3 py-1 text-sm border border-[var(--colors-border)] transition-colors duration-200 ${
                  item === page
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-[var(--colors-ui-base)] text-[var(--colors-text)] hover:bg-[var(--colors-border)]"
                }`}
                onClick={() => goToPage(item)}
              >
                {item}
              </button>
            )
          )}

          <button
            className="px-3 py-1 text-sm bg-[var(--colors-ui-base)] text-[var(--colors-text)] border border-[var(--colors-border)] rounded-r-md hover:bg-[var(--colors-border)] transition-colors duration-200 disabled:opacity-40"
            onClick={() => goToPage(page + 1)}
            disabled={page >= pages}
          >
            →
          </button>
        </nav>
      </div>
    </div>
  );
}

export default Pagination;
