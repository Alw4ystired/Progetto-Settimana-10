import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import { Link, useParams } from 'react-router'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import WeatherCard from '../components/WeatherCard'
import { getMeteo } from '../services/weatherApi'
import { FAVORITE_CITIES } from '../data/favoriteCities'

// Pagina di dettaglio: la città arriva dall'URL (/meteo/:cityName)
const CityDetail = () => {
    const { cityName } = useParams() // stesso nome scritto nella Route

    const [meteo, setMeteo] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [errore, setErrore] = useState(null)

    useEffect(() => {
        const carica = async () => {
            setIsLoading(true)
            setErrore(null)
            setMeteo(null) // toglie i dati della città precedente
            try {
                setMeteo(await getMeteo(cityName))
            } catch (err) {
                setErrore(err.message)
            } finally {
                setIsLoading(false)
            }
        }
        carica()
    }, [cityName]) // riparte quando cambia la città nell'URL

    return (
        <Container className="py-5" style={{ maxWidth: 520 }}>
            <Link to="/" className="d-inline-block mb-4">
                ← Torna alla home
            </Link>

            {isLoading && <Loader text={`Carico il meteo di ${cityName}…`} />}
            {errore && <ErrorMessage message={errore} />}
            {!isLoading && !errore && meteo && <WeatherCard meteo={meteo} />}

            {/* Link alle altre preferite */}
            <p className="mt-4 mb-2 small text-body-secondary">Altre città</p>
            <div className="d-flex flex-wrap gap-2">
                {FAVORITE_CITIES.filter((c) => c !== cityName).map((c) => (
                    <Link key={c} to={`/meteo/${encodeURIComponent(c)}`} className="btn btn-outline-secondary btn-sm">
                        {c}
                    </Link>
                ))}
            </div>
        </Container>
    )
}

export default CityDetail