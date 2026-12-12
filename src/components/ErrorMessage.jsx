import { Alert, Button } from 'react-bootstrap'
import { Link } from 'react-router'

// Messaggio di errore con pulsante "Riprova" e link alla home
const ErrorMessage = ({ message, onRetry }) => (
  <Alert variant="danger">
    <p className="mb-2">{message}</p>
    <div className="d-flex gap-3 align-items-center flex-wrap">
      {onRetry && (
        <Button variant="light" size="sm" onClick={onRetry}>
          Riprova
        </Button>
      )}
      <Link to="/">Torna alla home</Link>
    </div>
  </Alert>
)

export default ErrorMessage