# Netflix Clone

A Netflix-style React application built with Vite, Tailwind CSS, React Router, Axios, and TMDB API.

## Features

- Home page with featured movie banner
- Sticky navbar with scroll effect
- Horizontal movie rows for Trending, Top Rated, Originals, and genre collections
- Search functionality
- Trailer playback modal using YouTube
- Movie details page
- Responsive dark theme UI

## Install

1. Install dependencies:

```bash
npm install
```

2. Create your TMDB API environment file:

```bash
copy .env.example .env
```

3. Open `.env` and add your key:

```env
VITE_TMDB_API_KEY=YOUR_TMDB_API_KEY
```

4. Start the dev server:

```bash
npm run dev
```

5. Open the app in your browser at the URL shown in the terminal, typically `http://localhost:5173`.

## Notes

- The app loads movie data from TMDB using `axios`.
- Environment variables are read from Vite's `import.meta.env.VITE_TMDB_API_KEY`.
- Movie trailers are fetched from TMDB video endpoints and played with embedded YouTube.
