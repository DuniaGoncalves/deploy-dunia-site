import React, { useState, useEffect } from 'react'
import { ThemeProvider } from 'styled-components'
import { darkTheme, lightTheme, GlobalStyles } from './theme'
import Navbar from './components/Navbar'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CoffeeShopPage from './pages/CoffeeShopPage'
import JewelryShopPage from './pages/JewelryShopPage'
import ContentCreatorPage from './pages/ContentCreatorPage'

export default function App() {
  const [mode, setMode] = useState('dark')
  useEffect(() => { document.documentElement.style.scrollBehavior = 'smooth' }, [])
  const toggleTheme = () => setMode(m => (m === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeProvider theme={mode === 'dark' ? darkTheme : lightTheme}>
      <GlobalStyles />
      <Router>
        <Navbar toggleTheme={toggleTheme} mode={mode} />
        <div style={{ height: 18 }} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/coffee-shop" element={<CoffeeShopPage />} />
            <Route path="/jewelry-shop" element={<JewelryShopPage />} />
            <Route path="/content-creator" element={<ContentCreatorPage />} />
          </Routes>
        </main>
      </Router>
    </ThemeProvider>
  )
}