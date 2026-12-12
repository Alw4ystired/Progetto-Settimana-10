import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import CityDetail from './pages/CityDetail'
import NotFound from './pages/NotFound'
import './App.css'

// La Route genitore mostra sempre il Layout (header + footer).
// Le Route figlie compaiono al posto di <Outlet /> dentro il Layout.
const App = () => (
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="meteo/:cityName" element={<CityDetail />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
)

export default App