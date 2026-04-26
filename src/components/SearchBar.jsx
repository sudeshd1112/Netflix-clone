function SearchBar({ value, onChange }) {
  return (
    <form className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4 shadow-soft sm:px-6">
      <label htmlFor="movie-search" className="block text-sm font-semibold text-slate-200">
        Search movies and series
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="movie-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search for titles, actors, or genres..."
          className="w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-sm text-white outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-500/20"
        />
      </div>
    </form>
  )
}

export default SearchBar
