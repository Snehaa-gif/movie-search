import { useState } from "react";

/**
 * Poster image with a fallback: OMDb uses "N/A" when there is no poster,
 * and some poster links are broken, so both cases show a placeholder instead.
 */
function Poster({ src, title, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || src === "N/A" || failed) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 bg-slate-800 p-4 text-center text-slate-500 ${className}`}>
        <span className="text-4xl" aria-hidden="true">🎞️</span>
        <span className="text-xs">No poster available</span>
      </div>
    );
  }

  return <img src={src} alt={`${title} poster`} className={`object-cover ${className}`} loading="lazy" onError={() => setFailed(true)} />;
}

export default Poster;
