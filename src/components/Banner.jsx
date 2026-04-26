const imageBase = 'https://image.tmdb.org/t/p/original'

function Banner({ movie, onPlay }) {
  const backgroundImage = movie
    ? `${imageBase}${movie.backdrop_path || movie.poster_path}`
    : ''

  const title = movie?.title || movie?.name || movie?.original_name || 'Featured'
  const description = movie?.overview || 'Discover top movies and series from TMDB in a Netflix-inspired UI.'

  return (
    <header className="relative h-[72vh] min-h-[560px] overflow-hidden text-white">
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt={title}
          className="h-full w-full object-cover object-center transition duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/85 via-transparent to-zinc-950/60" />
      </div>

      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-16 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-600">Featured</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
          {description.length > 170 ? `${description.slice(0, 170)}...` : description}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={onPlay}
            className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-slate-200"
          >
            Play
          </button>
          <button
            type="button"
            className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            My List
          </button>
        </div>
      </div>
    </header>
  )
}

export default Banner
