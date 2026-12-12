import { Link, useParams } from 'react-router-dom'
import trabajos from '../data/trabajos'

export default function TrabajosDetailPage() {
  const { id } = useParams()
  const proyecto = trabajos.find((trabajo) => trabajo.id === id)

  if (!proyecto) {
    return (
      <section className="detail detail--empty">
        <h1 className="detail__title">Proyecto no encontrado</h1>
        <p>Es posible que el proyecto ya no esté disponible.</p>
        <Link className="detail__back" to="/trabajos">Volver a Trabajos</Link>
      </section>
    )
  }

  return (
    <section className="detail">
      <figure className="detail__figure">
        <div className="detail__img">
          {proyecto.imagen ? (
            <img src={proyecto.imagen} alt={`Imagen de ${proyecto.titulo}`} />
          ) : (
            <span className="detail__placeholder">{proyecto.titulo}</span>
          )}
        </div>
        {proyecto.pieDeImagen && <figcaption>{proyecto.pieDeImagen}</figcaption>}
      </figure>

      <div className="detail__info">
        <p className="detail__eyebrow">Proyecto</p>
        <h1 className="detail__title">{proyecto.titulo}</h1>
        <ul className="detail__list">
          <li><strong>Descripción:</strong> {proyecto.descripcion}</li>
          <li><strong>Proyecto/rol:</strong> {proyecto.proyecto}</li>
          <li><strong>Acciones:</strong> {proyecto.acciones}</li>
          <li><strong>Plataformas en las que salió:</strong> {proyecto.plataformas}</li>
        </ul>
        <Link className="detail__back" to="/trabajos">← Volver a Trabajos</Link>
      </div>
    </section>
  )
}
