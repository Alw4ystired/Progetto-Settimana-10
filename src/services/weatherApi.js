const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

export const getMeteo = async (city) => {
    if (!API_KEY) throw new Error('Chiave API mancante')

    const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=it`

    let response
    try {
        response = await fetch(url)
    } catch {
        throw new Error('Errore di rete: controlla la connessione.')
    }

    if (response.status === 404) throw new Error(`Città non trovata: "${city}".`)
    if (response.status === 401) throw new Error('Chiave API non valida o non ancora attiva.')
    if (!response.ok) throw new Error(`Il servizio meteo non risponde (HTTP ${response.status}).`)

    return await response.json()
}

// URL dell'icona OpenWeather
export const iconUrl = (icon, size = '2x') => `https://openweathermap.org/img/wn/${icon}@${size}.png`