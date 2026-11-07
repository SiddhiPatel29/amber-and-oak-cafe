import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <section id="home">
          <div className="container">
            <h1>Hero section coming soon</h1>
          </div>
        </section>
      </main>
    </>
  )
}

export default App