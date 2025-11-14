import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CoffeeShopPage from './pages/CoffeeShopPage'
import JewelryShopPage from './pages/JewelryShopPage'
import ContentCreatorPage from './pages/ContentCreatorPage'

export default function App() {
  return (
    <Router>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coffee-shop" element={<CoffeeShopPage />} />
          <Route path="/jewelry-shop" element={<JewelryShopPage />} />
          <Route path="/content-creator" element={<ContentCreatorPage />} />
        </Routes>
      </main>
    </Router>
  )
}