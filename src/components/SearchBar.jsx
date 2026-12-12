import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router'
import { Button, Form, ListGroup, Spinner } from 'react-bootstrap'
import { FiX } from 'react-icons/fi'
import { cercaCitta, getMeteo } from '../services/weatherApi'
import { countryName } from '../utils/format'

// Campo di ricerca con menu a tendina di città suggerite
// - Mentre scrivi: dopo 300 ms chiede alla Geocoding API le città con quel nome
// - Scegli un suggerimento: cerca "nome,paese" (es. "Rome,IT")
const SearchBar = ({ onSearchError }) => {
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [suggerimenti, setSuggerimenti] = useState([])
  const [aperto, setAperto] = useState(false) // la tendina è visibile?
  const navigate = useNavigate()
  const inputRef = useRef(null) // riferimento al campo per rimettergli il focus

  // ---------- Suggerimenti mentre scrivi ----------
  useEffect(() => {
    const testo = query.trim()
    if (testo.length < 2) return // con 0-1 lettere non chiedo niente

    const controller = new AbortController()
    // Aspetto 300 ms: se nel frattempo viene scritta un'altra lettera, la cleanup cancella questo timer e la richiesta parte solo quando si smette di scrivere
    const timer = setTimeout(async () => {
      try {
        const risultati = await cercaCitta(testo, controller.signal)
        // A volte la stessa città arriva due volte: tengo solo la prima
        const unici = risultati.filter(
          (c, i, arr) =>
            arr.findIndex((x) => x.name === c.name && x.state === c.state && x.country === c.country) === i,
        )
        setSuggerimenti(unici)
      } catch (err) {
        if (err.name !== 'AbortError') setSuggerimenti([]) // se fallisce niente tendina
      }
    }, 300) // 300 ms di attesa prima di fare la richiesta

    return () => {
      clearTimeout(timer) // annulla l'attesa
      controller.abort() // annulla la richiesta già partita
    }
  }, [query])

  // ---------- Controllo che la città esista e vado al dettaglio ----------
  const vaiAllaCitta = async (city) => {
    if (!city || isLoading) return // campo vuoto o ricerca già in corso: niente
    setAperto(false)
    setIsLoading(true)
    try {
      await getMeteo('weather', city) // se la città non esiste, salta al catch
      onSearchError(null)
      setQuery('')
      setSuggerimenti([])
      navigate(`/meteo/${encodeURIComponent(city)}`)
    } catch (err) {
      onSearchError(err.message) // risale al Layout
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    vaiAllaCitta(query.trim())
  }

  // Scelgo un suggerimento: cerco "nome,paese", così Roma IT e Rome US ad esempio non si confondono
  const scegli = (citta) => vaiAllaCitta(`${citta.name},${citta.country}`)

  // Bottone X che svuota il campo, chiude la tendina e rimette il cursore nel campo
  const cancella = () => {
    setQuery('')
    setSuggerimenti([])
    setAperto(false)
    inputRef.current?.focus()
  }

  // La tendina si vede solo se è aperta, ci sono almeno 2 lettere e ci sono risultati
  const mostraTendina = aperto && query.trim().length >= 2 && suggerimenti.length > 0

 return (
    <div className="position-relative">
      <Form onSubmit={handleSubmit} className="d-flex gap-2" role="search">
        {/* campo + pulsante X dentro un contenitore, cosi la X si posiziona su di lui */}
        <div className="search-field">
          <Form.Control
            ref={inputRef}
            className="search-input"
            type="text"
            placeholder="Es. Roma"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setAperto(true)
            }}
            onFocus={() => setAperto(true)}
            onBlur={() => setAperto(false)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setAperto(false)
            }}
            autoComplete="off" // niente suggerimenti del browser che sovrappongono alla tendina
            aria-label="Nome della città"
          />
          {/* la X compare solo se c'è testo da cancellare */}
          {query.length > 0 && (
            <button type="button" className="search-clear" onClick={cancella} aria-label="Cancella la ricerca">
              <FiX />
            </button>
          )}
        </div>

        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <Spinner size="sm" animation="border" role="status">
              <span className="visually-hidden">Caricamento...</span>
            </Spinner>
          ) : (
            'Cerca'
          )}
        </Button>
      </Form>

      {mostraTendina && (
        <ListGroup className="search-suggestions" aria-label="Città suggerite">
          {suggerimenti.map((citta) => (
            <ListGroup.Item
              key={`${citta.name}-${citta.state}-${citta.country}`}
              as="button"
              type="button"
              action
              // mousedown arriva prima del blur dell'input: senza questo la tendina si chiuderebbe prima che il click venga registrato
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => scegli(citta)}
            >
              <strong>{citta.local_names?.it ?? citta.name}</strong>
              <small className="text-body-secondary ms-2">
                {[citta.state, countryName(citta.country)].filter(Boolean).join(', ')}
              </small>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  )
}

export default SearchBar