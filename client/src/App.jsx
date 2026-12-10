import { useState } from 'react'
import { useRipple } from './hooks/useRipple.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import MenuSection from './components/MenuSection.jsx'
import FeaturesSection from './components/FeaturesSection.jsx'
import AboutSection from './components/AboutSection.jsx'
import GallerySection from './components/GallerySection.jsx'
import TestimonialsSection from './components/TestimonialsSection.jsx'
import ReservationCta from './components/ReservationCta.jsx'
import ReservationModal from './components/ReservationModal.jsx'
import ContactSection from './components/ContactSection.jsx'
import InstagramSection from './components/InstagramSection.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'

function App() {
  useRipple()
  // Three different buttons open the same modal, so the state lives here, in their closest common parent, and each button gets a function to use.
  const [reservationOpen, setReservationOpen] = useState(false)
  const openReservation = () => setReservationOpen(true)
  const closeReservation = () => setReservationOpen(false)

  return (
    <>
      <a className="skip-link" href="#main-content"> Skip to main content </a>

      <Navbar onReserve={openReservation}/>

      <main id="main-content">
        <Hero onReserve={openReservation} />
        <MenuSection />
        <FeaturesSection />
        <AboutSection />
        <GallerySection />
        <TestimonialsSection />
        <ReservationCta onBook={openReservation} />
        <ContactSection />
        <InstagramSection />
      </main>

      <Footer />
      <BackToTop />
      {reservationOpen && <ReservationModal onClose={closeReservation} />}
    </>
  )
}

export default App