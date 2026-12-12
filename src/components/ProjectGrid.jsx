import ProjectCard from './ProjectCard'
import '../styles/proyect-grid.css'

export default function ProjectGrid({ proyectos = [] }) {
  if (proyectos.length === 0) {
    return <p className="project-grid__empty">No hay proyectos disponibles por el momento.</p>
  }

  return (
    <div className="project-grid">
      {proyectos.map((proyecto) => (
        <ProjectCard key={proyecto.id} proyecto={proyecto} variant="grid" />
      ))}
    </div>
  )
}
