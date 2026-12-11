import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Alert, Container } from 'react-bootstrap'
import Header from './Header'

// Layout condiviso: header e footer restano fissi, <Outlet /> mostra la pagina corrente.
// Elevazione dello stato: l'errore di ricerca vive qui, così lo può mostrare sia l'header (che lo imposta) sia la zona sopra la pagina (dove si vede)
const Layout = () => {
    const [searchError, setSearchError] = useState(null)
    const location = useLocation()

    useEffect(() => {
        setSearchError(null)
    }, [location.pathname])

    return (
        <div className="d-flex flex-column min-vh-100">
            <Header onSearchError={setSearchError} />

            <main className="flex-grow-1">
                {searchError && (
                    <Container className="pt-4" style={{ maxWidth: 960 }}>
                        <Alert variant="danger" dismissible onClose={() => setSearchError(null)} className="mb-0">
                            {searchError}
                        </Alert>
                    </Container>
                )}
                <Outlet />
            </main>

            <footer className="border-top py-3 text-center small text-body-secondary">
                Dati meteo forniti da OpenWeatherMap
            </footer>
        </div>
    )
}

export default Layout