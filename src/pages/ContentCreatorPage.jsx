import React from 'react';
import { ThemeProvider } from 'styled-components';
import { theme } from '../sites/ContentCreator/styles/theme';
import { GlobalStyles } from '../sites/ContentCreator/styles/GlobalStyles';

import Header from '../sites/ContentCreator/components/Header';
import Footer from '../sites/ContentCreator/components/Footer';
import Hero from '../sites/ContentCreator/components/Hero';
import WorkGrid from '../sites/ContentCreator/components/WorkGrid';
import About from '../sites/ContentCreator/components/About';
import Services from '../sites/ContentCreator/components/Services';
import Contact from '../sites/ContentCreator/components/Contact';

export default function ContentCreatorPage() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Header />
      <main>
        <Hero />
        <WorkGrid />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
