import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import TrailerModal from '../components/TrailerModal'
import tmdb from '../services/api'

const imageBase = 'https://image.tmdb.org/t/p/original'

function MovieDetails() {
  const { id, type } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [trailerKey, setTrailerKey] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadMovie = async () => {
      setLoading(true)
      setError('')

      try {
        const movieData = await tmdb.getMovieDetails(id, type || 'movie')
        setMovie(movieData)
      } catch (fetchError) {
        setError('Unable to load movie details. Please return to the home page.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      loadMovie()
    }
  }, [id, type])

  const handleOpenTrailer = async () => {
    if (!movie) return

    try {
      const trailer =
        movie.videos?.results?.find((item) => item.site === 'YouTube' && item.type === 'Trailer') ||
        movie.videos?.results?.[0]

      if (!trailer) {
        setError('Trailer is not available for this title.')
        return
      }

      setTrailerKey(trailer.key)
      setIsModalOpen(true)
      setError('')
    } catch (trailerError) {
      setError('Unable to play trailer.')
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <main className="relative pt-24">
        <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
          >
            ← Back
          </button>

          {loading ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <p className="text-base text-slate-300">Loading movie details...</p>
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-8 text-red-100">
              <p>{error}</p>
            </div>
          ) : movie ? (
            <div className="space-y-10">
              <div className="relative overflow-hidden rounded-[2rem] bg-white/5 shadow-soft">
                <img
                  src={`${imageBase}${movie.backdrop_path || movie.poster_path}`}
                  alt={movie.title || movie.name}
                  className="h-[420px] w-full object-cover brightness-[0.65]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-10">
                  <p className="text-sm uppercase tracking-[0.28em] text-red-500">{type?.toUpperCase()}</p>
                  <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                    {movie.title || movie.name}
                  </h1>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
                    {movie.overview}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleOpenTrailer}
                      className="rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                    >
                      Watch Trailer
                    </button>
                    <span className="rounded-full bg-white/10 px-4 py-3 text-sm text-slate-200">
                      {Math.round(movie.vote_average * 10)}% Match
                    </span>
                    <span className="rounded-full bg-white/10 px-4 py-3 text-sm text-slate-200">
                      {movie.release_date || movie.first_air_date}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
                <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft">
                  <div>
                    <h2 className="mb-3 text-xl font-semibold text-white">Overview</h2>
                    <p className="text-sm leading-6 text-slate-300">{movie.overview}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-white/5 p-4">
                      <p className="text-sm uppercase text-slate-400">Genre</p>
                      <p className="mt-2 text-base text-white">{movie.genres?.map((genre) => genre.name).join(', ') || 'N/A'}</p>
                    </div>
                    <div className="rounded-3xl bg-white/5 p-4">
                      <p className="text-sm uppercase text-slate-400">Runtime</p>
                      <p className="mt-2 text-base text-white">{movie.runtime ? `${movie.runtime} min` : 'N/A'}</p>
                    </div>
                  </div>
                </div>

                <aside className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Cast</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      {movie.credits?.cast?.slice(0, 6).map((actor) => actor.name).join(', ') || 'Not available'}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Status</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{movie.status || 'Unknown'}</p>
                  </div>
                </aside>
              </div>
            </div>
          ) : null}
        </div>
      </main>

      <TrailerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} videoKey={trailerKey} />
    </div>
  )
}

export default MovieDetails
