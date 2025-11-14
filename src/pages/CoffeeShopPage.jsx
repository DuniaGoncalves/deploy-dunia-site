import React, { useState } from 'react';
import { ThemeProvider, createGlobalStyle } from 'styled-components';
import { sandEspresso, darkTheme } from '../sampleSites/CoffeeShop/theme';

import Navbar from '../sampleSites/CoffeeShop/Navbar';
import ThemeToggle from '../sampleSites/CoffeeShop/ThemeToggle';
import CoffeeHero from '../sampleSites/CoffeeShop/CoffeeHero';
import Menu from '../sampleSites/CoffeeShop/Menu';
import About from '../sampleSites/CoffeeShop/About';
import Gallery from '../sampleSites/CoffeeShop/Gallery';
import Hours from '../sampleSites/CoffeeShop/Hours';
import Contact from '../sampleSites/CoffeeShop/Contact';

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    transition: background 0.25s ease, color 0.25s ease;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1,h2,h3,h4 { margin: 0; }
`;

export default function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('caffeine-theme', next);
  };

  const activeTheme = theme === 'light' ? sandEspresso : darkTheme;

  return (
    <ThemeProvider theme={activeTheme}>
      <GlobalStyle />
      <Navbar />
      <ThemeToggle current={theme} onToggle={toggleTheme} />
      <main>
        <CoffeeHero />
        <Menu />
        <About />
        <Gallery />
        <Hours />
        <Contact />
      </main>
    </ThemeProvider>
  );
}

// import CoffeeHero from '../sampleSites/CoffeeShop/CoffeeHero'
// import Menu from '../sampleSites/CoffeeShop/Menu'
// import About from '../sampleSites/CoffeeShop/About'
// import Contact from '../sampleSites/CoffeeShop/Contact'

// export default function CoffeeShopPage(){
//   return (
//     <>
//       <CoffeeHero />
//       <Menu />
//       <About />
//       <Contact />
//     </>
//   )
// }
