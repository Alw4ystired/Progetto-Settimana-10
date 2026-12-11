import { Spinner } from 'react-bootstrap'

// Spinner da mostrare mentre isLoading è true
const Loader = ({ text = 'Caricamento meteo…' }) => (
  <div className="d-flex align-items-center gap-2">
    <Spinner animation="border" role="status">
      <span className="visually-hidden">Caricamento...</span>
    </Spinner>
    <span>{text}</span>
  </div>
)

export default Loader