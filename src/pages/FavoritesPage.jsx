import { Link } from "react-router-dom";
import MovieGrid from "../components/MovieGrid";
import { Message } from "../components/StatusMessage";
import { useFavorites } from "../context/FavoritesContext";

/** All the titles the user has saved. Saved in the browser, so they survive a refresh. */
function FavoritesPage() {
  const { favoritesList, favoritesCount } = useFavorites();

  return (
    <div className="animate-fade-in">
      <h1 className="mb-6 text-3xl font-bold">
        Your favourites <span className="text-lg font-normal text-slate-500">({favoritesCount})</span>
      </h1>

      {favoritesCount === 0 ? (
        <Message icon="♡" title="No favourites yet">
          <p>Tap the heart on any movie to save it here.</p>
          <Link to="/" className="mt-4 inline-block font-medium text-amber-400 hover:underline">Search movies →</Link>
        </Message>
      ) : (
        <MovieGrid movies={favoritesList} />
      )}
    </div>
  );
}

export default FavoritesPage;
