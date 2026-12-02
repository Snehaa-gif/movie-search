import { Link } from "react-router-dom";
import Poster from "./Poster";
import FavoriteButton from "./FavoriteButton";

/** One search result: poster, title, year, type, and a favourite button. Clicking opens the details page. */
function MovieCard({ movie }) {
  const { imdbID, Title, Year, Type, Poster: posterUrl } = movie;

  return (
    <Link
      to={`/movie/${imdbID}`}
      className="group animate-fade-in relative flex flex-col overflow-hidden rounded-xl bg-slate-900 ring-1 ring-slate-800 transition hover:-translate-y-1 hover:ring-amber-400/60"
    >
      <Poster src={posterUrl} title={Title} className="aspect-[2/3] w-full" />
      <div className="absolute right-2 top-2">
        <FavoriteButton movie={movie} />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="line-clamp-2 font-semibold leading-snug group-hover:text-amber-300">{Title}</h3>
        <p className="text-sm text-slate-400">
          {Year} · <span className="capitalize">{Type}</span>
        </p>
      </div>
    </Link>
  );
}

export default MovieCard;
