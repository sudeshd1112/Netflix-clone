import axios from 'axios'

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
})

const apiKey = import.meta.env.VITE_TMDB_API_KEY

const fetchData = async (path, params = {}) => {
  if (!apiKey) {
    throw new Error('Missing TMDB API key: add VITE_TMDB_API_KEY to your .env file')
  }

  const response = await api.get(path, {
    params: {
      api_key: apiKey,
      language: 'en-US',
      ...params,
    },
  })

  return response.data
}

const searchMovies = async (query) => {
  return fetchData('/search/movie', {
    query,
    include_adult: false,
    page: 1,
  })
}

const fetchMovieVideos = async (id, type = 'movie') => {
  return fetchData(`/${type}/${id}/videos`)
}

const getMovieDetails = async (id, type = 'movie') => {
  return fetchData(`/${type}/${id}`, {
    append_to_response: 'credits,videos',
  })
}

export default {
  fetchData,
  searchMovies,
  fetchMovieVideos,
  getMovieDetails,
}
