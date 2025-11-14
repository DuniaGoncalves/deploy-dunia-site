import React, { useState, useEffect } from 'react'
import { ThemeProvider } from 'styled-components'
import { darkTheme, lightTheme, GlobalStyles } from '../sites/DeployDunia/theme'
import Navbar from '../sites/DeployDunia/Navbar'
import Hero from '../sites/DeployDunia/Hero'
import Services from '../sites/DeployDunia/Services'
import Portfolio from '../sites/DeployDunia/Portfolio'
import About from '../sites/DeployDunia/About'
import Contact from '../sites/DeployDunia/Contact'

export default function Home(){
    const [mode, setMode] = useState('dark')
    useEffect(() => { document.documentElement.style.scrollBehavior = 'smooth' }, [])
    const toggleTheme = () => setMode(m => (m === 'dark' ? 'light' : 'dark'))
  
  return (
    <ThemeProvider theme={mode === 'dark' ? darkTheme : lightTheme}>
      <Navbar toggleTheme={toggleTheme} mode={mode} />
      <div style={{ height: 18 }} />
      <GlobalStyles />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Contact />
    </ThemeProvider>
  )
}
