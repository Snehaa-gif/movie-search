import { Link, NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

/** Navbar: logo plus links to Search and Favourites (with a count). */
function Navbar() {
  const { favoritesCount } = useFavorites();

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? "bg-amber-400/10 text-amber-300" : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-amber-400">
          <span aria-hidden="true">🎬</span> MovieFinder
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={linkClass}>
            Search
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            <span className="flex items-center gap-2">
              ♥ Favourites
              <span className="min-w-6 rounded-full bg-amber-400 px-2 py-0.5 text-center text-xs font-semibold text-slate-950">
                {favoritesCount}
              </span>
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
