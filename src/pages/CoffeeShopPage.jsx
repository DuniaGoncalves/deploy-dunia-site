import React, { useState } from 'react';
import { ThemeProvider, createGlobalStyle } from 'styled-components';
import { sandEspresso, darkTheme } from '../sites/CoffeeShop/theme';

import Navbar from '../sites/CoffeeShop/Navbar';
import ThemeToggle from '../sites/CoffeeShop/ThemeToggle';
import CoffeeHero from '../sites/CoffeeShop/CoffeeHero';
import Menu from '../sites/CoffeeShop/Menu';
import About from '../sites/CoffeeShop/About';
import Gallery from '../sites/CoffeeShop/Gallery';
import Hours from '../sites/CoffeeShop/Hours';
import Contact from '../sites/CoffeeShop/Contact';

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
