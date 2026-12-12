import { capitalize, formatCityDay, formatShortDate } from '../utils/format'
import WeatherIcon from './WeatherIcon'

// Quanti giorni mostrare: con 5 la lista non sta nell'altezza del grafico accanto
const GIORNI_MOSTRATI = 4

// Lista dei prossimi giorni con una barretta che mostra min e max su una scala comune
const ForecastList = ({ days, timezone }) => {
  // Prendo solo i primi giorni (slice NON modifica l'array originale)
  const giorni = days.slice(0, GIORNI_MOSTRATI)

  // Scala comune a tutte le barrette: dalla minima più bassa alla massima più alta
  const low = Math.min(...giorni.map((d) => d.min))
  const high = Math.max(...giorni.map((d) => d.max))
  const span = high - low || 1 // se fossero tutte uguali evito di dividere per zero

  return (
    <div className="panel forecast-panel">
      <div className="fc-head">
        <h2 className="panel-title">Prossimi giorni</h2>
        {/* Legenda: azzurro = pioggia, barretta = dalla minima alla massima */}
        <p className="fc-legend">
          <span className="fc-legend-pop">pioggia</span>
          <span>min</span>
          <span className="fc-legend-bar" />
          <span>max</span>
        </p>
      </div>

      {giorni.length > 0 ? (
        <ul className="forecast-list">
          {giorni.map((day) => (
            <li key={day.key} className="forecast-item">
              <span className="fc-day">
                <strong>{capitalize(formatCityDay(day.dt, timezone))}</strong>
                <small>{formatShortDate(day.dt, timezone)}</small>
              </span>
              <WeatherIcon icon={day.icon} description={day.description} className="weather-icon" />
              <span className="fc-pop" title="Probabilità di pioggia">
                {day.pop > 0 ? `${day.pop}%` : ''}
              </span>
              {/* Seconda riga: minima - barretta - massima */}
              <div className="fc-temps">
                <span className="fc-min">{Math.round(day.min)}°</span>
                <span className="fc-bar">
                  <span
                    style={{
                      left: `${((day.min - low) / span) * 100}%`,
                      right: `${((high - day.max) / span) * 100}%`,
                    }}
                  />
                </span>
                <span className="fc-max">{Math.round(day.max)}°</span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>Nessuna previsione disponibile.</p>
      )}
    </div>
  )
}

export default ForecastList
