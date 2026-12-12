const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// endpoint: 'weather' (meteo attuale) oppure 'forecast' (5 giorni, ogni 3 ore)
// signal: facoltativo, serve per annullare la richiesta [Tappa 7]
export const getMeteo = async (endpoint, city, signal) => {
    if (!API_KEY) throw new Error('Chiave API mancante')

    const url = `${BASE_URL}/${endpoint}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=it`

    let response
    try {
        response = await fetch(url, { signal })
    } catch (err) {
        if (err.name === 'AbortError') throw err
        throw new Error('Errore di rete: impossibile contattare il servizio meteo.')

    }

    if (response.status === 404) throw new Error(`Città non trovata: "${city}".`)
    if (response.status === 401) throw new Error('Chiave API non valida o non ancora attiva.')
    if (!response.ok) throw new Error(`Il servizio meteo non risponde (HTTP ${response.status}).`)

    return await response.json()
}

// Geocoding API: dato un nome restituisce fino a 5 città con quel nome,
// ognuna con paese (country), regione (state, se c'è) e nomi tradotti (local_names)
const GEO_URL = 'https://api.openweathermap.org/geo/1.0/direct'

export const cercaCitta = async (testo, signal) => {
  if (!API_KEY) throw new Error('Chiave API mancante')

  const url = `${GEO_URL}?q=${encodeURIComponent(testo)}&limit=5&appid=${API_KEY}`
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Suggerimenti non disponibili (HTTP ${response.status}).`)

  return await response.json() // un array, anche vuoto se non trova niente
}