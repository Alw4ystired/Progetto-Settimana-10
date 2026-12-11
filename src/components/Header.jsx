import { Link, NavLink } from 'react-router'
import { Container, Nav } from 'react-bootstrap'
import SearchBar from './SearchBar'
import { FAVORITE_CITIES } from '../data/favoriteCities'

// Calcolata una volta sola, quando il file viene caricato
const oggi = new Date().toLocaleDateString('it-IT', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

// L'Header non usa onSearchError: lo riceve dal Layout e lo passa alla SearchBar
const Header = ({ onSearchError }) => (
  <header className="border-bottom py-3">
    <Container className="d-flex flex-wrap align-items-center gap-3" style={{ maxWidth: 960 }}>
      <Link to="/" className="text-decoration-none text-body">
        <strong className="d-block">Meteo</strong>
        <small className="text-body-secondary">{oggi}</small>
      </Link>

      <div className="flex-grow-1" style={{ maxWidth: 420 }}>
        <SearchBar onSearchError={onSearchError} />
      </div>

      <Nav variant="pills" className="gap-1" aria-label="Città preferite">
        {FAVORITE_CITIES.slice(0, 4).map((city) => (
          // NavLink aggiunge da solo la classe "active" sulla città aperta
          <NavLink key={city} to={`/meteo/${encodeURIComponent(city)}`} className="nav-link py-1 px-2">
            {city}
          </NavLink>
        ))}
      </Nav>
    </Container>
  </header>
)

export default Header