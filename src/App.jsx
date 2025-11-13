import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )

  import { useState, useEffect } from 'react'
  import { ThemeProvider } from 'styled-components'
  import { darkTheme, lightTheme, GlobalStyles } from './theme'
  import Navbar from './components/Navbar'
  import ThemeToggle from './components/ThemeToggle'

  import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
  import Home from './pages/Home'
  import CoffeeShopPage from './pages/CoffeeShopPage'
  import JewelryShopPage from './pages/JewelryShopPage'
  import ContentCreatorPage from './pages/ContentCreatorPage'

  export default function App(){
    const [mode,setMode] = useState('dark')
    useEffect(()=>{document.documentElement.style.scrollBehavior='smooth'},[])
    function toggleTheme(){setMode(m=> m==='dark' ? 'light' : 'dark')}
    return (
      <ThemeProvider theme={mode==='dark' ? darkTheme : lightTheme}>
        <GlobalStyles />
        <Router>
          <Navbar toggleTheme={toggleTheme} mode={mode} />
          <div style={{paddingTop:24}} />
          <ThemeToggle toggleTheme={toggleTheme} mode={mode} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/coffee-shop" element={<CoffeeShopPage />} />
            <Route path="/jewelry-shop" element={<JewelryShopPage />} />
            <Route path="/content-creator" element={<ContentCreatorPage />} />
          </Routes>
        </Router>
      </ThemeProvider>
    )
  }
export default App
