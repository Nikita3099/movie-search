import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchMovieDetails, clearSelectedMovie } from '../features/movies/moviesSlice'

const MovieDetailsPage = () => {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const { selectedMovie } = useAppSelector(state => state.movies)

  useEffect(() => {
    if (id) dispatch(fetchMovieDetails(id))

    return () => {
      dispatch(clearSelectedMovie())
    }
  }, [id, dispatch])

  if (!selectedMovie) return <p>Loading...</p>

  return (
    <div style={{ padding: 20 }}>
      <h2>{selectedMovie.Title}</h2>
      <img src={selectedMovie.Poster} width="200" />
      <p>{selectedMovie.Plot}</p>
    </div>
  )
}

export default MovieDetailsPage