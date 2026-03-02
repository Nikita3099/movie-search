import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { searchMovies } from '../features/movies/moviesSlice'
import { addFavorite, removeFavorite } from '../features/favorites/favoritesSlice'

const HomePage = () => {
  const dispatch = useAppDispatch()
  const { movies, loading } = useAppSelector(state => state.movies)
  const favorites = useAppSelector(state => state.favorites.favorites)

  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')

  // debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query)
    }, 500)

    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    if (debouncedQuery.trim()) {
      dispatch(searchMovies(debouncedQuery))
    }
  }, [debouncedQuery, dispatch])

  const isFavorite = (id: string) =>
    favorites.some(f => f.imdbID === id)

  return (
    <div style={{ padding: 20 }}>
      <h1>Movie Search</h1>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter movie title"
        style={{ padding: 8, marginRight: 8 }}
      />

      {loading && <p>Loading...</p>}

      {!loading && debouncedQuery && movies.length === 0 && (
        <p>No movies found.</p>
      )}

      {/* GRID */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 20,
          marginTop: 20
        }}
      >
        {movies.map(movie => (
          <div
            key={movie.imdbID}
            style={{
              border: '1px solid #ddd',
              borderRadius: 8,
              padding: 10,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <Link
              to={`/movie/${movie.imdbID}`}
              style={{ textDecoration: 'none', color: 'black' }}
            >
              <img
                src={
                  movie.Poster !== 'N/A'
                    ? movie.Poster
                    : 'https://via.placeholder.com/200x300?text=No+Image'
                }
                alt={movie.Title}
                style={{
                  width: '100%',
                  height: 300,
                  objectFit: 'cover',
                  borderRadius: 6
                }}
              />

              <h3 style={{ fontSize: 16 }}>
                {movie.Title}
              </h3>

              <p style={{ margin: 0 }}>
                {movie.Year}
              </p>
            </Link>

            {isFavorite(movie.imdbID) ? (
              <button
                onClick={() => dispatch(removeFavorite(movie.imdbID))}
                style={{ marginTop: 8 }}
              >
                Remove
              </button>
            ) : (
              <button
                onClick={() => dispatch(addFavorite(movie))}
                style={{ marginTop: 8 }}
              >
                Add to Favorites
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default HomePage