import { useRef } from 'react'
import ProjectCard from './ProjectCard'
import '../styles/project-carousel.css'

export default function ProjectCarousel({ proyectos = [] }) {
  const trackRef = useRef(null)

  const mover = (direccion) => {
    const elemento = trackRef.current
    if (!elemento) return

    elemento.scrollBy({
      left: direccion * elemento.clientWidth * 0.75,
      behavior: 'smooth',
    })
  }

  if (proyectos.length === 0) {
    return <p className="carousel__empty">Próximamente se agregarán proyectos.</p>
  }

  return (
    <div className="carousel" aria-label="Carrusel de proyectos">
      <button
        className="carousel__btn carousel__btn--prev"
        type="button"
        onClick={() => mover(-1)}
        aria-label="Ver proyectos anteriores"
      >
        ←
      </button>

      <div className="carousel__track" ref={trackRef}>
        {proyectos.map((proyecto) => (
          <ProjectCard key={proyecto.id} proyecto={proyecto} variant="carousel" />
        ))}
      </div>

      <button
        className="carousel__btn carousel__btn--next"
        type="button"
        onClick={() => mover(1)}
        aria-label="Ver proyectos siguientes"
      >
        →
      </button>
    </div>
  )
}
