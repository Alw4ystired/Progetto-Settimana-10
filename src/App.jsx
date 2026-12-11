import { useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'         
import SearchBar from './components/SearchBar'
import Loader from './components/Loader'
import ErrorMessage from './components/ErrorMessage'
import WeatherCard from './components/WeatherCard'
import FavoriteCityCard from './components/FavoriteCityCard'
import { FAVORITE_CITIES } from './data/favoriteCities'
import { getMeteo } from './services/weatherApi'

// App è il padre di SearchBar e WeatherCard, lo stato è qui
const App = () => {
  const [cittaCercata, setCittaCercata] = useState('')
  const [meteo, setMeteo] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errore, setErrore] = useState(null)

 
  const cercaMeteo = async (citta) => {
    setCittaCercata(citta) 
    setIsLoading(true)
    setErrore(null)
    setMeteo(null)
    try {
      setMeteo(await getMeteo(citta))
    } catch (err) {
      setErrore(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Container className="py-5" style={{ maxWidth: 960 }}>
      <h1 className="mb-4">Che tempo fa?</h1>

      <SearchBar onSearch={cercaMeteo} disabled={isLoading} />

      {isLoading && <Loader />}
      {errore && <ErrorMessage message={errore} onRetry={() => cercaMeteo(cittaCercata)} />}
      {!isLoading && !errore && meteo && <WeatherCard meteo={meteo} />}

      {/* griglia delle città preferite */}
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

export default App