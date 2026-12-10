import { useState } from 'react'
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
import './App.css'

// Temporary stand-in for sections we haven't rebuilt in React yet.
function Placeholder({ id, title }) {
  return (
    <section id={id} className="placeholder-section">
      <div className="container">
        <h2>{title} coming soon</h2>
      </div>
    </section>
  )
}

function App() {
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
      {reservationOpen && <ReservationModal onClose={closeReservation} />}
    </>
  )
}

export default App