import Testimonials from '../sites/EventRentals/Testimonials'
import ContactForm from '../sites/EventRentals/ContactForm'
import Header from '../sites/EventRentals/Header'
import Footer from '../sites/EventRentals/Footer'
import Hero from '../sites/EventRentals/Hero'
import Services from '../sites/EventRentals/Services'
import Gallery from '../sites/EventRentals/Gallery'
import FeaturedPackage from '../sites/EventRentals/FeaturedPackage'
import { ThemeProvider } from 'styled-components'
import { theme } from '../sites/EventRentals/theme'
import { GlobalStyles } from '../sites/EventRentals/GlobalStyles'

export default function EventRentalsPage(){
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <FeaturedPackage />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
