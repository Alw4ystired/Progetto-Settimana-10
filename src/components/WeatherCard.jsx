import { Card } from 'react-bootstrap'
import WeatherIcon from './WeatherIcon'

// Componente "di presentazione": riceve i dati e li mostra, non fa fetch e non ha stato
const WeatherCard = ({ meteo }) => {
  const tempo = meteo.weather?.[0]

  return (
    <Card>
      <Card.Body className="text-center">
        <Card.Title>
          {meteo.name}, {meteo.sys?.country}
        </Card.Title>
        <WeatherIcon icon={tempo?.icon} description={tempo?.description} />
        <p className="display-4 mb-0">{Math.round(meteo.main.temp)}°C</p>
        <p className="text-capitalize">{tempo?.description}</p>
      </Card.Body>
    </Card>
  )
}

export default WeatherCard