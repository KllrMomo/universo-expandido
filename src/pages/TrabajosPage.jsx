import ProjectGrid from '../components/ProjectGrid'
import trabajos from '../data/trabajos'

export default function TrabajosPage() {
  return (
    <section className="trabajos">
      <p className="trabajos__eyebrow">Portafolio</p>
      <h1 className="trabajos__title">Trabajos</h1>
      <p className="trabajos__intro">Una selección de proyectos audiovisuales y creativos.</p>
      <ProjectGrid proyectos={trabajos} />
    </section>
  )
}
