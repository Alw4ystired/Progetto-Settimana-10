import { useState } from 'react'
import { Button, Form } from 'react-bootstrap'

// La SearchBar gestisce SOLO il testo che l'utente sta scrivendo.
// Al submit chiama onSearch(città), cosa succede dopo lo decide il padre.
const SearchBar = ({ onSearch, disabled = false }) => {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const city = query.trim()
    if (!city) return // se la ricerca è vuota non succede niente
    onSearch(city)
  }

  return (
    <Form onSubmit={handleSubmit} className="d-flex gap-2 mb-4">
      <Form.Control
        type="text"
        placeholder="Es. Roma"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Nome della città"
      />
      <Button type="submit" disabled={disabled}>
        Cerca
      </Button>
    </Form>
  )
}

export default SearchBar