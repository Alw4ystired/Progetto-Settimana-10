import { iconUrl } from '../services/weatherApi'

// Se manca l'icona non mostra niente (null), invece di un'immagine rotta
const WeatherIcon = ({ icon, description = '', size = '2x' }) =>
  icon ? <img src={iconUrl(icon, size)} alt={description} /> : null

export default WeatherIcon