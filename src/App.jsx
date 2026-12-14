import { useEffect } from 'react'
import { Link, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import LandingPage from './pages/LandingPage'
import TrabajosPage from './pages/TrabajosPage'
import TrabajosDetailPage from './pages/TrabajosDetailPage'
import './App.css'

// Sube al inicio al cambiar de página, o baja a la sección si hay #hash.
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Espera a que React renderice la página antes de buscar el elemento.
      window.requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [pathname, hash])

  return null
}

function NotFoundPage() {
  return (
    <section className="not-found">
      <p className="not-found__eyebrow">404</p>
      <h1 className="not-found__title">Página no encontrada</h1>
      <p className="not-found__text">La página que buscas no existe o fue movida.</p>
      <Link className="not-found__link" to="/">Volver al inicio</Link>
    </section>
  )
}

export default function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Header />
      <main className="app__main">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/trabajos" element={<TrabajosPage />} />
          <Route path="/trabajos/:id" element={<TrabajosDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
