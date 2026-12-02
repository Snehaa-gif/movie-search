/**
 * Pagination: Previous / Next plus a few page numbers around the current page.
 */
function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  // Up to 5 page numbers centred on the current page
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  const pages = [];
  for (let p = start; p <= end; p++) pages.push(p);

  const base = "min-w-10 rounded-lg px-3 py-2 text-sm font-medium transition";

  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      <button type="button" onClick={() => onPageChange(page - 1)} disabled={page === 1}
        className={`${base} bg-slate-800 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40`}>
        ← Prev
      </button>
      {pages.map((p) => (
        <button key={p} type="button" onClick={() => onPageChange(p)} aria-current={p === page ? "page" : undefined}
          className={`${base} ${p === page ? "bg-amber-400 text-slate-950" : "bg-slate-800 hover:bg-slate-700"}`}>
          {p}
        </button>
      ))}
      <button type="button" onClick={() => onPageChange(page + 1)} disabled={page === totalPages}
        className={`${base} bg-slate-800 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40`}>
        Next →
      </button>
      <span className="w-full text-center text-xs text-slate-500">
        Page {page} of {totalPages}
      </span>
    </nav>
  );
}

export default Pagination;
