import { Link, NavLink } from 'react-router'
import { Container, Nav } from 'react-bootstrap'
import { WiDaySunny } from 'react-icons/wi'
import SearchBar from './SearchBar'
import { FAVORITE_CITIES } from '../data/favoriteCities'
import { capitalize } from '../utils/format'

// Calcolata una volta sola, quando il file viene caricato
const oggi = capitalize(
  new Date().toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }),
)

// L'Header non usa onSearchError: lo riceve dal Layout e lo passa alla SearchBar
const Header = ({ onSearchError }) => (
  <header className="app-header py-3">
    <Container className="d-flex flex-wrap align-items-center gap-3" style={{ maxWidth: 960 }}>
      {/* Logo: icona + nome dell'app, con la data sotto. Cliccandolo si torna alla home */}
      <Link to="/" className="brand">
        <span className="brand-icon" aria-hidden="true">
          <WiDaySunny />
        </span>
        <span className="brand-text">
          <span className="brand-name">
            Epi<span>Meteo</span>
          </span>
          <small className="brand-date">{oggi}</small>
        </span>
      </Link>

      <div className="flex-grow-1" style={{ maxWidth: 420 }}>
        <SearchBar onSearchError={onSearchError} />
      </div>

      <Nav variant="pills" className="fav-pills gap-1" aria-label="Città preferite">
        {FAVORITE_CITIES.slice(0, 4).map((city) => (
          // NavLink aggiunge da solo la classe "active" sulla città aperta
          <NavLink key={city} to={`/meteo/${encodeURIComponent(city)}`} className="nav-link">
            {city}
          </NavLink>
        ))}
      </Nav>
    </Container>
  </header>
)

export default Header