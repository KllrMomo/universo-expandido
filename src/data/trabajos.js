// Reemplaza estos datos con tus proyectos reales.
// imagen: importa tu imagen (import poster from '../assets/mi-poster.jpg') y ponla aquí.
const trabajos = Array.from({ length: 9 }, (_, i) => ({
  id: `proyecto-${i + 1}`,
  titulo: `Título ${i + 1}`,
  imagen: null,
  descripcion: 'Descripción del proyecto.',
  proyecto: 'Cortometraje',
  acciones: 'Dirección, guion',
  plataformas: 'Festivales, YouTube',
  pieDeImagen: 'Póster de lanzamiento',
}))

export default trabajos
