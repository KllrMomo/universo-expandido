import { Link } from 'react-router-dom'
import SocialIcons from './SocialIcons'
import '../styles/footers.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <SocialIcons className="footer__social" />
        <nav className="footer__nav" aria-label="Navegación del pie de página">
          <Link to="/">Home</Link>
          <Link to="/trabajos">Trabajos</Link>
          <Link to="/#bio">Bio</Link>
        </nav>
      </div>
      <p className="footer__name">Nadia Islas</p>
      <p className="footer__copyright">© {new Date().getFullYear()} Nadia Islas</p>
    </footer>
  )
}
