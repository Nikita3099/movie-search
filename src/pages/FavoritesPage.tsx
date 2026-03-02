import { useAppSelector, useAppDispatch } from '../app/hooks'
import { removeFavorite } from '../features/favorites/favoritesSlice'
import { Link } from 'react-router-dom'

const FavoritesPage = () => {
  const dispatch = useAppDispatch()
  const { favorites } = useAppSelector(state => state.favorites)

  return (
    <div style={{ padding: 20 }}>
      <h1>Favorites</h1>

      {favorites.length === 0 && <p>No favorite movies yet.</p>}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 20,
          marginTop: 20
        }}
      >
        {favorites.map(movie => (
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

            <button
              onClick={() => dispatch(removeFavorite(movie.imdbID))}
              style={{ marginTop: 8 }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FavoritesPage