import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import CityDetail from './pages/CityDetail'
import NotFound from './pages/NotFound'

// App decide quale pagina mostrare in base all'URL
const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/meteo/:cityName" element={<CityDetail />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
)

export default App