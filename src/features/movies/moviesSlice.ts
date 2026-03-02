import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { searchMoviesAPI, getMovieDetailsAPI } from './moviesAPI'
import { MovieSearchResult, MovieDetails, SearchResponse } from './types'

interface MoviesState {
  movies: MovieSearchResult[]
  selectedMovie: MovieDetails | null
  loading: boolean
  error: string | null
}

const initialState: MoviesState = {
  movies: [],
  selectedMovie: null,
  loading: false,
  error: null
}

export const searchMovies = createAsyncThunk<SearchResponse, string>(
  'movies/search',
  async (query) => {
    return await searchMoviesAPI(query)
  }
)

export const fetchMovieDetails = createAsyncThunk<MovieDetails, string>(
  'movies/details',
  async (id) => {
    return await getMovieDetailsAPI(id)
  }
)

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    clearSelectedMovie: (state) => {
      state.selectedMovie = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchMovies.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading = false

        const movies = action.payload.Search || []

        const uniqueMovies = Array.from(
          new Map(movies.map(movie => [movie.imdbID, movie])).values()
        )

        state.movies = uniqueMovies
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Search error'
      })

      .addCase(fetchMovieDetails.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.loading = false
        state.selectedMovie = action.payload
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Details loading error'
      })
  }
})

export const { clearSelectedMovie } = moviesSlice.actions
export default moviesSlice.reducer