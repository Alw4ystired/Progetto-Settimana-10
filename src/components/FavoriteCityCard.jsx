import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Card, Spinner } from 'react-bootstrap'
import { getMeteo } from '../services/weatherApi'
import WeatherIcon from './WeatherIcon'

// Ogni card è indipendente: ha i suoi tre stati e fa la sua fetch. Se una fallisce, alle altre non cambia niente. Non c'è stato condiviso tra le card.
const FavoriteCityCard = ({ city }) => {
  const [meteo, setMeteo] = useState(null)
  const [isLoading, setIsLoading] = useState(true) // la card nasce già "in caricamento"
  const [errore, setErrore] = useState(null)

  useEffect(() => {
    const carica = async () => {
      setIsLoading(true)
      setErrore(null)
      try {
        setMeteo(await getMeteo(city))
      } catch (err) {
        setErrore(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    carica()
  }, [city]) // riparte solo se cambia la città ricevuta come prop

  const tempo = meteo?.weather?.[0]

  return (
    <Link to={`/meteo/${encodeURIComponent(city)}`} className="d-block h-100 text-decoration-none">
      <Card className="h-100 text-center">
        <Card.Body>
          <Card.Title>{city}</Card.Title>

          {isLoading && (
            <Spinner animation="border" size="sm" role="status">
              <span className="visually-hidden">Caricamento...</span>
            </Spinner>
          )}

          {errore && <p className="text-danger small mb-0">Meteo non disponibile</p>}

          {!isLoading && !errore && meteo && (
            <>
              <WeatherIcon icon={tempo?.icon} description={tempo?.description} />
              <p className="fs-2 mb-0">{Math.round(meteo.main.temp)}°</p>
              <p className="text-capitalize mb-1">{tempo?.description}</p>
              <p className="small text-body-secondary mb-0">
                min {Math.round(meteo.main.temp_min)}° · max {Math.round(meteo.main.temp_max)}°
              </p>
            </>
          )}
        </Card.Body>
      </Card>
    </Link>
  )
}

export default FavoriteCityCard