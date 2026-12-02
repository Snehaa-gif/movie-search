import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";
import Pagination from "../components/Pagination";
import { Spinner, Message } from "../components/StatusMessage";
import { searchMovies, RESULTS_PER_PAGE } from "../services/omdbApi";

/**
 * Search page. The search text, type and page number live in the URL
 * (e.g. /?q=batman&type=movie&page=2), so results can be shared and the
 * Back button returns to the same results after viewing a movie.
 */
function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const type = searchParams.get("type") || "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // { message, notFound }

  // Run the search whenever the query, type or page in the URL changes
  useEffect(() => {
    if (!query.trim()) {
      setMovies([]);
      setTotalResults(0);
      setError(null);
      return;
    }

    let ignore = false; // drop the answer if a newer search has started
    setLoading(true);
    setError(null);

    searchMovies({ query, type, page })
      .then((data) => {
        if (ignore) return;
        setMovies(data.movies);
        setTotalResults(data.totalResults);
      })
      .catch((err) => {
        if (ignore) return;
        setMovies([]);
        setTotalResults(0);
        setError({ message: err.message, notFound: err.notFound });
      })
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [query, type, page]);

  const updateParams = (changes) => {
    const next = { q: query, type, page: String(page), ...changes };
    // keep the URL tidy: leave out empty values and page 1
    const clean = {};
    if (next.q) clean.q = next.q;
    if (next.type) clean.type = next.type;
    if (next.page && next.page !== "1") clean.page = next.page;
    setSearchParams(clean);
  };

  const handleSearch = (text) => updateParams({ q: text.trim(), page: "1" });
  const handleTypeChange = (newType) => updateParams({ type: newType, page: "1" });
  const handlePageChange = (newPage) => {
    updateParams({ page: String(newPage) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalPages = Math.ceil(totalResults / RESULTS_PER_PAGE);

  return (
    <div className="animate-fade-in">
      <section className="mb-8 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Find your next <span className="text-amber-400">favourite</span> movie
        </h1>
        <p className="mt-2 text-slate-400">Search millions of movies, series and episodes.</p>
      </section>

      <SearchBar initialQuery={query} type={type} onSearch={handleSearch} onTypeChange={handleTypeChange} />

      <section className="mt-8" aria-live="polite">
        {!query && (
          <Message icon="🍿" title="Start by searching for a title">
            Try “Batman”, “Harry Potter” or “Friends”.
          </Message>
        )}

        {query && loading && <Spinner label="Searching..." />}

        {query && !loading && error && (
          error.notFound ? (
            <Message icon="🔍" title="No results found">
              Nothing matched “{query}”{type && ` in ${type}s`}. Check the spelling or try another title.
            </Message>
          ) : (
            <Message icon="⚠️" title="Something went wrong" tone="error">
              {error.message}
            </Message>
          )
        )}

        {query && !loading && !error && movies.length > 0 && (
          <>
            <p className="mb-4 text-sm text-slate-400">
              {totalResults.toLocaleString()} results for “<span className="text-slate-200">{query}</span>”
            </p>
            <MovieGrid movies={movies} />
            <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
          </>
        )}
      </section>
    </div>
  );
}

export default SearchPage;
