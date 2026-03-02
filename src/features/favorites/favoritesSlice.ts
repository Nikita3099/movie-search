import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { MovieSearchResult } from '../movies/types'

const loadFavorites = (): MovieSearchResult[] => {
  const data = localStorage.getItem('favorites')
  return data ? JSON.parse(data) : []
}

interface FavoritesState {
  favorites: MovieSearchResult[]
}

const initialState: FavoritesState = {
  favorites: loadFavorites()
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<MovieSearchResult>) => {
      const exists = state.favorites.find(
        f => f.imdbID === action.payload.imdbID
      )
      if (!exists) {
        state.favorites.push(action.payload)
        localStorage.setItem('favorites', JSON.stringify(state.favorites))
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(
        f => f.imdbID !== action.payload
      )
      localStorage.setItem('favorites', JSON.stringify(state.favorites))
    }
  }
})

export const { addFavorite, removeFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer