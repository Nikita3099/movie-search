import { Link } from 'react-router-dom'
import { AppRouter } from './router'

function App() {
  return (
    <>
      <nav style={{ padding: 10 }}>
        <Link to="/">Home</Link> |{' '}
        <Link to="/favorites">Favorites</Link>
      </nav>

      <AppRouter />
    </>
  )
}

export default App