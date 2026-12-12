import { WiSunrise, WiSunset } from 'react-icons/wi'
import { formatCityTime, relativeFromNow } from '../utils/format'

// Alba e tramonto nell'ora locale della città: due riquadri compatti con icona, titolo e informazioni.
// Su schermi larghi la card prende l'altezza della card della città accanto (vedi .sun-col in App.css).
const SunCard = ({ sunrise, sunset, timezone }) => {
  if (!sunrise || !sunset) return null // se ci sono dati mancanti non mostra niente

  return (
    <div className="panel sun-card">
      <h2 className="panel-title">Alba e tramonto</h2>

      <div className="sun-box">
        <div className="sun-box-icon" aria-hidden="true">
          <WiSunrise />
        </div>
        <h3 className="sun-box-title">Alba</h3>
        <p className="sun-box-info">
          <span className="sun-box-time">{formatCityTime(sunrise, timezone)}</span>
          <span className="sun-box-rel">{relativeFromNow(sunrise)}</span>
        </p>
      </div>

      <div className="sun-box">
        <div className="sun-box-icon" aria-hidden="true">
          <WiSunset />
        </div>
        <h3 className="sun-box-title">Tramonto</h3>
        <p className="sun-box-info">
          <span className="sun-box-time">{formatCityTime(sunset, timezone)}</span>
          <span className="sun-box-rel">{relativeFromNow(sunset)}</span>
        </p>
      </div>
    </div>
  )
}

export default SunCard
