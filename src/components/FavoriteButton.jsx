import { useFavorites } from "../context/FavoritesContext";

/** Heart button that adds or removes a title from favourites. */
function FavoriteButton({ movie, size = "sm" }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(movie.imdbID);
  const label = active ? "Remove from favourites" : "Add to favourites";

  if (size === "lg") {
    return (
      <button
        type="button"
        onClick={() => toggleFavorite(movie)}
        className={`rounded-lg px-5 py-2.5 font-medium transition ${
          active ? "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/40 hover:bg-rose-500/25" : "bg-amber-400 text-slate-950 hover:bg-amber-300"
        }`}
      >
        {active ? "♥ In your favourites" : "♡ Add to favourites"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault(); // the card is a link, so don't open the movie
        toggleFavorite(movie);
      }}
      aria-label={label}
      title={label}
      className={`grid h-9 w-9 place-items-center rounded-full text-lg backdrop-blur transition ${
        active ? "bg-rose-500 text-white" : "bg-slate-950/70 text-slate-200 hover:bg-slate-900"
      }`}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}

export default FavoriteButton;
