import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import MenuSection from './components/MenuSection.jsx'
import FeaturesSection from './components/FeaturesSection.jsx'
import AboutSection from './components/AboutSection.jsx'
import GallerySection from './components/GallerySection.jsx'
import TestimonialsSection from './components/TestimonialsSection.jsx'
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
  return (
    <>
      <a className="skip-link" href="#main-content"> Skip to main content </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <MenuSection />
        <FeaturesSection />
        <AboutSection />
        <GallerySection />
        <TestimonialsSection />
        <Placeholder id="contact" title="Contact" />
      </main>
    </>
  )
}

export default App