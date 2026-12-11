import { Col, Container, Row } from 'react-bootstrap'
import { useNavigate } from 'react-router'
import SearchBar from '../components/SearchBar'
import FavoriteCityCard from '../components/FavoriteCityCard'
import { FAVORITE_CITIES } from '../data/favoriteCities'

// Home: ricerca + griglia delle città preferite, cercare una città non scarica il meteo qui, ma porta alla pagina di dettaglio
const Home = () => {
    const navigate = useNavigate()

    const vaiAlDettaglio = (city) => {
        navigate(`/meteo/${encodeURIComponent(city)}`)
    }

    return (
        <Container className="py-5" style={{ maxWidth: 960 }}>
            <h1 className="mb-4">Che tempo fa?</h1>

            <div style={{ maxWidth: 520 }}>
                <SearchBar onSearch={vaiAlDettaglio} />
            </div>

            <h2 className="h4 mt-5 mb-3">Città preferite</h2>
            <Row xs={2} md={3} lg={5} className="g-3">
                {FAVORITE_CITIES.map((city) => (
                    <Col key={city}>
                        <FavoriteCityCard city={city} />
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default Home