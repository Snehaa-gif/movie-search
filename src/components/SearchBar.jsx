import { useEffect, useState } from "react";

const TYPES = [
  { value: "", label: "All types" },
  { value: "movie", label: "Movies" },
  { value: "series", label: "Series" },
  { value: "episode", label: "Episodes" },
];

/**
 * Search bar with a type dropdown. The search runs when the form is submitted;
 * changing the type runs it again straight away (the API does the filtering).
 */
function SearchBar({ initialQuery, type, onSearch, onTypeChange }) {
  const [text, setText] = useState(initialQuery);

  // keep the box in sync when the URL changes (e.g. Back button)
  useEffect(() => setText(initialQuery), [initialQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(text);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row" role="search">
      <label htmlFor="search" className="sr-only">Movie title</label>
      <input
        id="search"
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search for a movie, e.g. Batman"
        className="flex-1 rounded-xl bg-slate-900 px-4 py-3 text-slate-100 placeholder-slate-500 ring-1 ring-slate-700 outline-none focus:ring-2 focus:ring-amber-400"
      />
      <label htmlFor="type" className="sr-only">Type</label>
      <select
        id="type"
        value={type}
        onChange={(e) => onTypeChange(e.target.value)}
        className="rounded-xl bg-slate-900 px-4 py-3 text-slate-100 ring-1 ring-slate-700 outline-none focus:ring-2 focus:ring-amber-400"
      >
        {TYPES.map((t) => (
          <option key={t.value} value={t.value}>{t.label}</option>
        ))}
      </select>
      <button type="submit" className="rounded-xl bg-amber-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
