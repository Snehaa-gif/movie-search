/**
 * API service: every call to the OMDb API goes through this file.
 * The API key comes from the VITE_OMDB_API_KEY environment variable (see .env.example).
 */
const BASE_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export const RESULTS_PER_PAGE = 10; // OMDb always returns 10 results per page

async function request(params) {
  if (!API_KEY) {
    throw new Error("The OMDb API key is missing. Add VITE_OMDB_API_KEY to your .env file.");
  }

  const url = `${BASE_URL}?${new URLSearchParams({ apikey: API_KEY, ...params })}`;

  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error("Could not reach the movie database. Check your internet connection and try again.");
  }

  if (response.status === 401) throw new Error("The OMDb API key is invalid or not activated yet.");
  if (!response.ok) throw new Error(`The movie database returned an error (status ${response.status}).`);

  const data = await response.json();

  // OMDb returns { Response: "False", Error: "..." } for problems such as "Movie not found!"
  if (data.Response === "False") {
    const error = new Error(data.Error || "Something went wrong.");
    error.notFound = /not found/i.test(data.Error || "");
    throw error;
  }
  return data;
}

/**
 * Search by title. `type` (movie, series or episode) is sent to the API itself,
 * so OMDb does the filtering. Returns { movies, totalResults }.
 */
export async function searchMovies({ query, type = "", page = 1 }) {
  const params = { s: query.trim(), page: String(page) };
  if (type) params.type = type;

  const data = await request(params);
  return { movies: data.Search || [], totalResults: Number(data.totalResults) || 0 };
}

/** Full details for one title, looked up by its IMDb ID. */
export function getMovieDetails(imdbId) {
  return request({ i: imdbId, plot: "full" });
}
