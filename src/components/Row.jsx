import { Link } from 'react-router-dom'

const imageBase = 'https://image.tmdb.org/t/p/w500'

function Row({ title, movies = [], mediaType = 'movie', onTrailer }) {
  if (!movies.length) {
    return null
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <span className="text-sm text-slate-400">{movies.length} titles</span>
      </div>

      <div className="group relative overflow-hidden">
        <div className="flex gap-4 overflow-x-scroll pb-2 scrollbar-hide scroll-smooth">
          {movies.map((movie) => {
            const poster = movie.poster_path || movie.backdrop_path
            const routeType = movie.media_type || mediaType || (movie.title ? 'movie' : 'tv')

            return (
              <div key={movie.id} className="min-w-[180px] shrink-0 transform transition duration-300 hover:-translate-y-1 hover:scale-[1.03]">
                <div className="overflow-hidden rounded-3xl bg-white/5 shadow-soft">
                  <Link to={`/movie/${routeType}/${movie.id}`} className="block">
                    <img
                      src={poster ? `${imageBase}${poster}` : 'https://via.placeholder.com/500x750?text=No+Image'}
                      alt={movie.title || movie.name}
                      className="h-[270px] w-full object-cover transition duration-500 hover:opacity-90"
                    />
                  </Link>
                  <div className="space-y-2 p-3">
                    <p className="text-sm font-semibold text-white">
                      {movie.title || movie.name || 'Unknown Title'}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onTrailer(movie)}
                        className="rounded-full bg-red-600 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-700"
                      >
                        Trailer
                      </button>

                      <Link
                        to={`/movie/${routeType}/${movie.id}`}
                        className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300 transition hover:text-white"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Row
