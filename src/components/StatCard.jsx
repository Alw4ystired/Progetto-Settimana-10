import { Card } from 'react-bootstrap'
import { FiArrowDown, FiArrowUp, FiMinus } from 'react-icons/fi'

// Card di un singolo valore. La stessa card viene usata 4 volte con props diverse.
// delta: variazione prevista nelle prossime 3 ore
const StatCard = ({ icon, label, value, unit, delta }) => {
  // valori calcolati nel render, niente stato.
  // Trend è un componente (un'icona di react-icons), per questo il nome inizia con la maiuscola
  let Trend = FiMinus
  if (delta > 0.05) Trend = FiArrowUp
  else if (delta < -0.05) Trend = FiArrowDown

  return (
    <Card className="h-100">
      <Card.Body>
        <div className="stat-card-icon" aria-hidden="true">
          {icon}
        </div>
        <div className="small text-body-secondary">{label}</div>
        <div className="fs-4 fw-semibold">
          {value} <small className="fs-6 fw-normal">{unit}</small>
        </div>
        {delta !== undefined && (
          <div className="small text-body-secondary" title="Variazione nelle prossime 3 ore">
            <Trend aria-hidden="true" /> {Math.abs(delta).toFixed(1)} {unit} tra 3 ore
          </div>
        )}
      </Card.Body>
    </Card>
  )
}

export default StatCard
