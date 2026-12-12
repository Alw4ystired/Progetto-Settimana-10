import {
  WiCloud,
  WiCloudy,
  WiDayCloudy,
  WiDayFog,
  WiDayRain,
  WiDaySnow,
  WiDaySunny,
  WiDayThunderstorm,
  WiNa,
  WiNightAltCloudy,
  WiNightAltRain,
  WiNightAltSnow,
  WiNightAltThunderstorm,
  WiNightClear,
  WiNightFog,
  WiShowers,
} from 'react-icons/wi'

// OpenWeather manda un codice icona (es. "01d" = sereno di giorno, "10n" = pioggia di notte).
// Questa "tabella" collega ogni codice all'icona di react-icons (famiglia Weather Icons).
// Elenco dei codici: https://openweathermap.org/weather-conditions
const ICONE = {
  '01d': WiDaySunny, // sereno
  '01n': WiNightClear,
  '02d': WiDayCloudy, // poco nuvoloso
  '02n': WiNightAltCloudy,
  '03d': WiCloud, // nubi sparse
  '03n': WiCloud,
  '04d': WiCloudy, // nuvoloso
  '04n': WiCloudy,
  '09d': WiShowers, // rovesci
  '09n': WiShowers,
  '10d': WiDayRain, // pioggia
  '10n': WiNightAltRain,
  '11d': WiDayThunderstorm, // temporale
  '11n': WiNightAltThunderstorm,
  '13d': WiDaySnow, // neve
  '13n': WiNightAltSnow,
  '50d': WiDayFog, // nebbia
  '50n': WiNightFog,
}

// Icona della condizione meteo. Se manca il codice non mostra niente.
// La dimensione si decide dal CSS con font-size, il colore con color (come un testo).
const WeatherIcon = ({ icon, description = '', className = '' }) => {
  if (!icon) return null

  // Il nome inizia con la maiuscola perché lo usiamo come componente: <Icona />
  const Icona = ICONE[icon] ?? WiNa // WiNa = "non disponibile", per codici sconosciuti

  return <Icona className={`weather-icon ${className}`} title={description} aria-label={description} role="img" />
}

export default WeatherIcon
