import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { Col, Container, Row } from 'react-bootstrap'
import { getMeteo } from '../services/weatherApi'
import {
    capitalize,
    cityDate,
    countryName,
    dailySummary,
    formatCityTime,
    msToKmh,
    round1,
    weatherTheme,
} from '../utils/format'
import ErrorMessage from '../components/ErrorMessage'
import ForecastList from '../components/ForecastList'
import Loader from '../components/Loader'
import WeatherIcon from '../components/WeatherIcon'
import StatCard from '../components/StatCard'
import SunCard from '../components/SunCard'
import TemperatureChart from '../components/TemperatureChart'
import { WiHumidity, WiRain, WiStrongWind, WiThermometer } from 'react-icons/wi'
import { FiMapPin } from 'react-icons/fi'

// Pagina di dettaglio: la città arriva dall'URL (/meteo/:cityName)
const CityDetail = () => {
    const { cityName } = useParams() // stesso nome scritto nella Route

    const [meteo, setMeteo] = useState(null)
    const [previsioni, setPrevisioni] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [errore, setErrore] = useState(null)
    const [tentativo, setTentativo] = useState(0) // cambia quando si preme Riprova


    useEffect(() => {
        const controller = new AbortController()
        const carica = async () => {
            setIsLoading(true)
            setErrore(null)

            try {
                // le due richieste partono insieme e aspetto che finiscano entrambe
                const [attuale, prossimi] = await Promise.all([
                    getMeteo('weather', cityName, controller.signal),
                    getMeteo('forecast', cityName, controller.signal),
                ])
                setMeteo(attuale)
                setPrevisioni(prossimi.list ?? [])
            } catch (err) {
                if (err.name !== 'AbortError') setErrore(err.message) // annullamento voluto: non è un errore
            } finally {
                if (!controller.signal.aborted) setIsLoading(false)   // richiesta annullata: non tocco lo stato
            }
        }
        carica()
        return () => controller.abort() // annulla se cambio pagina prima della risposta
    }, [cityName, tentativo])

    // ---------- I tre stati della UI  ----------
    if (isLoading) {
        return (
            <Container className="py-5" style={{ maxWidth: 960 }}>
                <Loader text={`Carico il meteo di ${cityName}…`} />
            </Container>
        )
    }

    if (errore) {
        return (
            <Container className="py-5" style={{ maxWidth: 960 }}>
                <ErrorMessage message={errore} onRetry={() => setTentativo((t) => t + 1)} />
            </Container>
        )
    }

    if (!meteo || !previsioni) return null

    // ---------- Valori calcolati direttamente nel render ----------
    const timezone = meteo.timezone ?? 0
    const now = Math.floor(Date.now() / 1000)
    const todayKey = cityDate(now, timezone).toISOString().slice(0, 10)
    const ora = formatCityTime(now, timezone)
    const tempo = meteo.weather?.[0] ?? {}
    const descrizione = capitalize(tempo.description)
    const prossima = previsioni[0] // previsione tra circa 3 ore
    const dopo = previsioni[1] // previsione tra circa 6 ore

    const vento = msToKmh(meteo.wind?.speed ?? 0)
    const pioggia = prossima ? round1((prossima.pop ?? 0) * 100) : 0
    const giorni = dailySummary(previsioni, timezone, todayKey)

    return (
        <Container className="py-5" style={{ maxWidth: 960 }}>
            <Row className="g-4">
                {/* Card principale con il meteo attuale */}
                <Col lg={8}>
                    <section className={`hero-card theme-${weatherTheme(tempo.id, tempo.icon)}`}>
                        <div className="hero-top">
                            <div>
                                <h1 className="hero-city">{meteo.name}</h1>
                                <p className="hero-country">
                                    <FiMapPin aria-hidden="true" /> {countryName(meteo.sys?.country)}
                                </p>
                            </div>
                            <span className="hero-time" title="Ora locale della città">
                                {ora}
                            </span>
                        </div>

                        <div className="hero-main">
                            <div>
                                <p className="hero-temp">{Math.round(meteo.main.temp)}°C</p>
                                <p className="hero-desc">{descrizione}</p>
                                <p className="hero-range">
                                    min {Math.round(meteo.main.temp_min)}° · max {Math.round(meteo.main.temp_max)}° · percepita{' '}
                                    {Math.round(meteo.main.feels_like)}°
                                </p>
                            </div>
                            <WeatherIcon icon={tempo.icon} description={descrizione} className="hero-icon" />
                        </div>
                    </section>
                </Col>
                <Col lg={4} className="sun-col">
                    <SunCard sunrise={meteo.sys?.sunrise} sunset={meteo.sys?.sunset} timezone={timezone} />
                </Col>

                {/* Quattro valori principali: stesso componente, props diverse */}
                <Col xs={12}>
                    <Row xs={2} md={4} className="g-3">
                        <Col>
                            <StatCard
                                icon={<WiStrongWind className="fs-1 text-info" />}
                                label="Vento"
                                value={vento}
                                unit="km/h"
                                delta={prossima ? round1(msToKmh(prossima.wind.speed) - vento) : undefined}
                            />
                        </Col>
                        <Col>
                            <StatCard
                                icon={<WiRain className="fs-1 text-primary" />}
                                label="Probabilità di pioggia"
                                value={pioggia}
                                unit="%"
                                delta={dopo ? round1((dopo.pop ?? 0) * 100 - pioggia) : undefined}
                            />
                        </Col>
                        <Col>
                            <StatCard
                                icon={<WiThermometer className="fs-1 text-warning" />}
                                label="Temperatura"
                                value={round1(meteo.main.temp)}
                                unit="°C"
                                delta={prossima ? round1(prossima.main.temp - meteo.main.temp) : undefined}
                            />
                        </Col>
                        <Col>
                            <StatCard
                                icon={<WiHumidity className="fs-1 text-info" />}
                                label="Umidità"
                                value={meteo.main.humidity}
                                unit="%"
                                delta={prossima ? prossima.main.humidity - meteo.main.humidity : undefined}
                            />
                        </Col>
                    </Row>
                </Col>

                <Col lg={7}>
                    <TemperatureChart
                        previsioni={previsioni}
                        timezone={timezone}
                        title={`Temperature intorno alle ${ora} nei prossimi giorni`}
                    />
                </Col>
                <Col lg={5}>
                    <ForecastList days={giorni} timezone={timezone} />
                </Col>
            </Row>
        </Container>
    )
}

export default CityDetail