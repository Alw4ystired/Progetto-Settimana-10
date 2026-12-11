import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Button, Form, Spinner } from 'react-bootstrap'
import { getMeteo } from '../services/weatherApi'

// La SearchBar gestisce SOLO il testo che l'utente sta scrivendo.
// Al submit chiama onSearch(città), cosa succede dopo lo decide il padre.
const SearchBar = ({ onSearchError }) => {
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const city = query.trim()
    if (!city || isLoading) return // campo vuoto o ricerca già in corso: niente

    setIsLoading(true)
    try {
      await getMeteo(city) // se la città non esiste, qui parte l'errore e salto al catch
      onSearchError(null)
      setQuery('')
      navigate(`/meteo/${encodeURIComponent(city)}`)
    } catch (err) {
      onSearchError(err.message) // risale al Layout
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Form onSubmit={handleSubmit} className="d-flex gap-2 mb-4" role="search">
      <Form.Control
        type="text"
        placeholder="Es. Roma"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Nome della città"
      />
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
  )
}

export default SearchBar