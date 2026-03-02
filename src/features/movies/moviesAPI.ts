const API_KEY = '64405bd2'
const BASE_URL = 'https://www.omdbapi.com'

export const searchMoviesAPI = async (query: string) => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`)
  return res.json()
}

export const getMovieDetailsAPI = async (id: string) => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}`)
  return res.json()
}