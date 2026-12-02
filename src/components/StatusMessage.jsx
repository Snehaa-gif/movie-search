/** Loading spinner, or a friendly message box for errors and empty results. */
export function Spinner({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-amber-400" />
      <p className="mt-4">{label}</p>
    </div>
  );
}

export function Message({ icon = "🎬", title, children, tone = "neutral" }) {
  const tones = {
    neutral: "bg-slate-900 ring-slate-800",
    error: "bg-rose-500/10 ring-rose-500/30",
  };
  return (
    <div className={`mx-auto mt-6 max-w-lg rounded-2xl p-8 text-center ring-1 ${tones[tone]}`}>
      <p className="text-5xl" aria-hidden="true">{icon}</p>
      <h2 className="mt-4 text-xl font-semibold">{title}</h2>
      {children && <div className="mt-2 text-slate-400">{children}</div>}
    </div>
  );
}
