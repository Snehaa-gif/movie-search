import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Poster from "../components/Poster";
import FavoriteButton from "../components/FavoriteButton";
import { Spinner, Message } from "../components/StatusMessage";
import { getMovieDetails } from "../services/omdbApi";

/** OMDb uses "N/A" for missing values */
const has = (value) => value && value !== "N/A";

/** Details page: larger poster, title, year, genre, plot, ratings and cast. */
function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    getMovieDetails(id)
      .then((data) => !ignore && setMovie(data))
      .catch((err) => !ignore && setError(err))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [id]);

  // Go back to the results if we came from them, otherwise to the search page
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/"));

  if (loading) return <Spinner label="Loading movie details..." />;

  if (error) {
    return (
      <Message icon={error.notFound ? "🔍" : "⚠️"} title={error.notFound ? "Movie not found" : "Could not load this movie"} tone={error.notFound ? "neutral" : "error"}>
        <p>{error.notFound ? "We couldn't find a title with this ID." : error.message}</p>
        <Link to="/" className="mt-4 inline-block font-medium text-amber-400 hover:underline">← Back to search</Link>
      </Message>
    );
  }

  const facts = [
    ["Released", movie.Released],
    ["Runtime", movie.Runtime],
    ["Rated", movie.Rated],
    ["Director", movie.Director],
    ["Writer", movie.Writer],
    ["Language", movie.Language],
    ["Country", movie.Country],
    ["Box office", movie.BoxOffice],
    ["Seasons", movie.totalSeasons],
  ];

  return (
    <article className="animate-fade-in">
      <button type="button" onClick={goBack} className="mb-6 text-sm font-medium text-slate-400 hover:text-amber-300">
        ← Back to results
      </button>

      <div className="grid gap-8 md:grid-cols-[320px_1fr] lg:gap-12">
        <Poster src={movie.Poster} title={movie.Title} className="aspect-[2/3] w-full max-w-xs rounded-2xl shadow-2xl ring-1 ring-slate-800 md:max-w-none" />

        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">{movie.Title}</h1>
          <p className="mt-2 text-slate-400">
            {[movie.Year, movie.Type && movie.Type[0].toUpperCase() + movie.Type.slice(1), has(movie.Runtime) && movie.Runtime]
              .map((part) => part || "")
              .join("   ")
              .trim()
              .replace(/ {3}/g, " · ")}
          </p>

          {has(movie.Genre) && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Genres">
              {movie.Genre.split(", ").map((genre) => (
                <li key={genre} className="rounded-full bg-amber-400/10 px-3 py-1 text-sm text-amber-300 ring-1 ring-amber-400/30">{genre}</li>
              ))}
            </ul>
          )}

          {/* Ratings */}
          <div className="mt-6 flex flex-wrap gap-3">
            {has(movie.imdbRating) && (
              <div className="rounded-xl bg-slate-900 px-4 py-3 ring-1 ring-slate-800">
                <p className="text-2xl font-bold text-amber-400">★ {movie.imdbRating}<span className="text-sm text-slate-500">/10</span></p>
                <p className="text-xs text-slate-400">IMDb{has(movie.imdbVotes) && ` · ${movie.imdbVotes} votes`}</p>
              </div>
            )}
            {(movie.Ratings || []).map((rating) =>
              rating.Source === "Internet Movie Database" ? null : (
                <div key={rating.Source} className="rounded-xl bg-slate-900 px-4 py-3 ring-1 ring-slate-800">
                  <p className="text-2xl font-bold">{rating.Value}</p>
                  <p className="text-xs text-slate-400">{rating.Source}</p>
                </div>
              )
            )}
            {has(movie.Metascore) && !(movie.Ratings || []).some((r) => r.Source === "Metacritic") && (
              <div className="rounded-xl bg-slate-900 px-4 py-3 ring-1 ring-slate-800">
                <p className="text-2xl font-bold">{movie.Metascore}</p>
                <p className="text-xs text-slate-400">Metascore</p>
              </div>
            )}
          </div>

          <div className="mt-6">
            <FavoriteButton movie={movie} size="lg" />
          </div>

          {has(movie.Plot) && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold">Plot</h2>
              <p className="mt-2 leading-relaxed text-slate-300">{movie.Plot}</p>
            </section>
          )}

          {has(movie.Actors) && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold">Cast</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {movie.Actors.split(", ").map((actor) => (
                  <li key={actor} className="rounded-lg bg-slate-900 px-3 py-2 text-sm ring-1 ring-slate-800">{actor}</li>
                ))}
              </ul>
            </section>
          )}

          <dl className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {facts.map(([label, value]) =>
              has(value) ? (
                <div key={label} className="border-b border-slate-800 pb-2">
                  <dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt>
                  <dd className="mt-0.5 text-slate-200">{value}</dd>
                </div>
              ) : null
            )}
          </dl>

          {has(movie.Awards) && <p className="mt-6 text-sm text-slate-400">🏆 {movie.Awards}</p>}
        </div>
      </div>
    </article>
  );
}

export default MovieDetailsPage;
