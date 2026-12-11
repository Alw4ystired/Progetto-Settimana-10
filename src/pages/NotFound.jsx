import { Container } from 'react-bootstrap'
import { Link } from 'react-router'
import { DEFAULT_CITY } from '../data/favoriteCities'

// Pagina 404: la mostra la Route path="*"
const NotFound = () => (
    <Container className="py-5 text-center">
        <p className="display-1 fw-bold mb-0">404</p>
        <p className="lead mb-4">Pagina non trovata.</p>
        <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to={`/meteo/${DEFAULT_CITY}`} className="btn btn-warning"> {/* Ha le classi di un bottone ma è un link */}
                Torna al meteo
            </Link>
            <Link to="/" className="btn btn-outline-secondary">
                Vai alla home
            </Link>
        </div>
    </Container>
)

export default NotFound