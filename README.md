# MovieFinder: Movie Search App

A movie search app built with **React**, **React Router** and **Tailwind CSS**, using the [OMDb API](https://www.omdbapi.com/).

**Live demo:** https://wondrous-rolypoly-16a162.netlify.app/

## Features

- **Search** for movies, series and episodes by title or keyword
- **Results grid** with poster, title, year and type (2 to 5 columns depending on screen size)
- **Type filter** dropdown (All, Movies, Series, Episodes). The filter is sent to the OMDb API as the `type` parameter, so the API does the filtering (no `array.filter()` anywhere in the code)
- **Pagination** with Prev / Next and page numbers (OMDb returns 10 results per page)
- **Details page** for each title: large poster, title, year, genre, full plot, IMDb and other ratings, cast, director, runtime, awards and more
- **Favourites**: add or remove with the heart button, see them on the Favourites page, saved in `localStorage`
- **Error handling**: friendly messages for "no results", network problems, a missing or invalid API key, and unknown movie IDs. Missing posters show a placeholder
- Search, type and page live in the URL (`/?q=batman&type=movie&page=2`), so the Back button returns to the same results

## Routes

| Path | Page |
| --- | --- |
| `/` | Search page |
| `/movie/:id` | Movie details (by IMDb ID) |
| `/favorites` | Favourites |
| `*` | 404 page |

## Project structure

```
src/
├── services/omdbApi.js          # All API calls: searchMovies(), getMovieDetails()
├── context/FavoritesContext.jsx # Favourites state + localStorage
├── pages/
│   ├── SearchPage.jsx
│   ├── MovieDetailsPage.jsx
│   ├── FavoritesPage.jsx
│   └── NotFoundPage.jsx
└── components/
    ├── Navbar.jsx  SearchBar.jsx  MovieGrid.jsx  MovieCard.jsx
    ├── Pagination.jsx  Poster.jsx  FavoriteButton.jsx  StatusMessage.jsx
public/_redirects                # Lets Netlify serve /movie/... and /favorites directly
```

## Run locally

1. Get a free API key from https://www.omdbapi.com/apikey.aspx
2. Then:

```bash
git clone https://github.com/Snehaa-gif/movie-search.git
cd movie-search
npm install
cp .env.example .env     # put your key in .env
npm run dev              # http://localhost:5173
```

## Tech stack

React 19, React Router, Tailwind CSS v4, Vite, Fetch API.
