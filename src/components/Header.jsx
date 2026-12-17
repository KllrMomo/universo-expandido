import { Link, NavLink } from 'react-router-dom'
import SocialIcons from './SocialIcons'
import logo from '../assets/logo.png'
import '../styles/header.css'

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="header__logo" aria-label="Universo Expandido, ir al inicio">
        <img src={logo} alt="Logo de Universo Expandido" />
      </Link>

      <nav className="header__nav" aria-label="Navegación principal">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/trabajos">Trabajos</NavLink>
        <Link to="/#bio">Bio</Link>
      </nav>

      <SocialIcons className="header__social" />
    </header>
  )
}
