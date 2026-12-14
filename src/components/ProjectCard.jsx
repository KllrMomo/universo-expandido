import { Link } from 'react-router-dom'
import '../styles/project-card.css'

// variant: 'grid' (página Trabajos) | 'carousel' (landing)
export default function ProjectCard({ proyecto, variant = 'grid' }) {
  return (
    <Link
      to={`/trabajos/${proyecto.id}`}
      className={`project-card project-card--${variant}`}
      aria-label={`Ver detalles de ${proyecto.titulo}`}
    >
      <div className="project-card__img">
        {proyecto.imagen ? (
          <img src={proyecto.imagen} alt={`Imagen de ${proyecto.titulo}`} loading="lazy" />
        ) : (
          <span className="project-card__placeholder" aria-hidden="true">{proyecto.titulo}</span>
        )}
      </div>
      <h3 className="project-card__title">{proyecto.titulo}</h3>
    </Link>
  )
}
