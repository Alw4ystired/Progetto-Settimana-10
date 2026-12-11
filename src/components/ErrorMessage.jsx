import { Alert } from 'react-bootstrap'

const ErrorMessage = ({ message }) => (
  <Alert variant="danger">
    <p className="mb-2">{message}</p>
  </Alert>
)

export default ErrorMessage