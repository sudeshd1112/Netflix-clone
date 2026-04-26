import { useEffect, useMemo, useState } from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import Row from '../components/Row'
import SearchBar from '../components/SearchBar'
import TrailerModal from '../components/TrailerModal'
import LoadingSkeleton from '../components/LoadingSkeleton'
import tmdb from '../services/api'
import { requests } from '../utils/requests'

const ROW_SECTIONS = [
  { title: 'Netflix Originals', request: requests.fetchNetflixOriginals, mediaType: 'tv' },
  { title: 'Trending Now', request: requests.fetchTrending, mediaType: 'movie' },
  { title: 'Top Rated', request: requests.fetchTopRated, mediaType: 'movie' },
  { title: 'Action Movies', request: requests.fetchActionMovies, mediaType: 'movie' },
  { title: 'Comedy Movies', request: requests.fetchComedyMovies, mediaType: 'movie' },
  { title: 'Horror Movies', request: requests.fetchHorrorMovies, mediaType: 'movie' },
  { title: 'Romance Movies', request: requests.fetchRomanceMovies, mediaType: 'movie' },
]

function Home() {
  const [rows, setRows] = useState([])
  const [featuredMovie, setFeaturedMovie] = useState(null)
  const [trailerKey, setTrailerKey] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const visibleRows = useMemo(() => {
    if (searchTerm.trim() && searchResults.length) {
      return [{ title: `Search results for "${searchTerm}"`, movies: searchResults, mediaType: 'movie' }, ...rows]
    }
    return rows
  }, [rows, searchResults, searchTerm])

  useEffect(() => {
    const loadAllRows = async () => {
      setLoading(true)
      setError('')

      try {
        const results = await Promise.all(
          ROW_SECTIONS.map((row) => tmdb.fetchData(row.request)),
        )

        const loadedRows = ROW_SECTIONS.map((row, index) => ({
          ...row,
          movies: results[index].results || [],
        }))

        setRows(loadedRows)
        const originals = loadedRows.find((row) => row.title === 'Netflix Originals')?.movies || []
        setFeaturedMovie(originals[Math.floor(Math.random() * originals.length)] || loadedRows[0]?.movies[0] || null)
      } catch (fetchError) {
        setError('Unable to load movie collections from TMDB. Please check your API key and network connection.')
      } finally {
        setLoading(false)
      }
    }

    loadAllRows()
  }, [])

  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults([])
      return
    }

    const timer = window.setTimeout(async () => {
      try {
        const data = await tmdb.searchMovies(searchTerm)
        setSearchResults(data.results || [])
      } catch (searchError) {
        setError('Search failed. Please try again.')
      }
    }, 360)

    return () => window.clearTimeout(timer)
  }, [searchTerm])

  const closeModal = () => {
    setIsModalOpen(false)
    setTrailerKey('')
  }

  const openTrailer = async (movie) => {
    if (!movie) {
      return
    }

    try {
      const type = movie.media_type || (movie.title ? 'movie' : 'tv')
      const videoData = await tmdb.fetchMovieVideos(movie.id, type)
      const trailer =
        videoData.results.find((video) => video.site === 'YouTube' && video.type === 'Trailer') ||
        videoData.results[0]

      if (!trailer) {
        setError('Trailer not available for this title.')
        return
      }

      setTrailerKey(trailer.key)
      setIsModalOpen(true)
      setError('')
    } catch (videoError) {
      setError('Unable to load trailer. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <main className="relative pt-24">
        {featuredMovie && <Banner movie={featuredMovie} onPlay={() => openTrailer(featuredMovie)} />}

        <section className="mx-auto max-w-7xl space-y-10 px-4 pb-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 pt-6">
            <SearchBar value={searchTerm} onChange={setSearchTerm} />
            {error && (
              <p className="rounded-3xl border border-red-500/60 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {error}
              </p>
            )}
          </div>

          {loading ? (
            <LoadingSkeleton rows={5} />
          ) : (
            visibleRows.map((row) => (
              <Row
                key={row.title}
                title={row.title}
                movies={row.movies}
                mediaType={row.mediaType}
                onTrailer={openTrailer}
              />
            ))
          )}
        </section>
      </main>

      <TrailerModal isOpen={isModalOpen} onClose={closeModal} videoKey={trailerKey} />
    </div>
  )
}

export default Home
