import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Spinner } from 'react-bootstrap'
import { FiArrowRight } from 'react-icons/fi'
import { capitalize, weatherTheme } from '../utils/format'
import { getMeteo } from '../services/weatherApi'
import WeatherIcon from './WeatherIcon'

// Ogni card è indipendente: ha i suoi tre stati e fa la sua fetch. Se una fallisce, alle altre non cambia niente. Non c'è stato condiviso tra le card.
const FavoriteCityCard = ({ city }) => {
  const [meteo, setMeteo] = useState(null)
  const [isLoading, setIsLoading] = useState(true) // la card nasce già "in caricamento"
  const [errore, setErrore] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const carica = async () => {
      setIsLoading(true)
      setErrore(null)
      try {
        setMeteo(await getMeteo('weather', city, controller.signal))
      } catch (err) {
        if (err.name !== 'AbortError') setErrore(err.message)
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }
    carica()
    return () => controller.abort() // annulla la richiesta se la card sparisce
  }, [city]) // riparte solo se cambia la città ricevuta come prop


  const tempo = meteo?.weather?.[0]
  // finché il meteo non c'è, uso il tema "nuvoloso"
  const theme = tempo ? weatherTheme(tempo.id, tempo.icon) : 'clouds'

  return (
    // Tutta la card è il Link: le classi del collega vanno direttamente qui
    <Link to={`/meteo/${encodeURIComponent(city)}`} className={`fav-card theme-${theme}`}>
      <div className="fav-card-top">
        <h3>{city}</h3>
        {tempo && <WeatherIcon icon={tempo.icon} description={tempo.description} className="weather-icon" />}
      </div>

      {isLoading && (
        <Spinner animation="border" size="sm" role="status" className="mt-3">
          <span className="visually-hidden">Caricamento...</span>
        </Spinner>
      )}
      {errore && <p className="fav-desc">Meteo non disponibile</p>}
      {!isLoading && !errore && meteo && (
        <>
          <p className="fav-temp">{Math.round(meteo.main.temp)}°</p>
          <p className="fav-desc">{capitalize(tempo?.description)}</p>
          <p className="fav-range">
            min {Math.round(meteo.main.temp_min)}° · max {Math.round(meteo.main.temp_max)}°
          </p>
        </>
      )}
      <span className="fav-cta">
        Vedi dettaglio <FiArrowRight aria-hidden="true" />
      </span>
    </Link>
  )
}

export default FavoriteCityCard