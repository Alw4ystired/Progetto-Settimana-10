import { Col, Container, Row } from 'react-bootstrap'
import FavoriteCityCard from '../components/FavoriteCityCard'
import { FAVORITE_CITIES } from '../data/favoriteCities'

// La ricerca è nell'header, qui le città preferite
const Home = () => (
  <Container className="py-5" style={{ maxWidth: 960 }}>
    <h1 className="mb-2">Che tempo fa?</h1>
    <p className="text-body-secondary mb-5">
      Cerca una città nella barra in alto oppure scegli una delle tue preferite.
    </p>

    <h2 className="h4 mb-3">Città preferite</h2>
    <Row xs={2} md={3} lg={5} className="g-3">
      {FAVORITE_CITIES.map((city) => (
        <Col key={city}>
          <FavoriteCityCard city={city} />
        </Col>
      ))}
    </Row>
  </Container>
)

export default Home