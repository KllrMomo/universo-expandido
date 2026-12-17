import ProjectCarousel from '../components/ProjectCarousel'
import trabajos from '../data/trabajos'
import bioPic from '../assets/bio_pic.jpeg'
import '../styles/landing.css'

export default function LandingPage() {
  return (
    <>
      <section className="landing__title-wrap">
        <h1 className="landing__title">Nadia Islas</h1>
      </section>

      <section className="landing__hero" aria-label="Presentación">
        <div className="landing__hero-content">
          <span className="landing__hero-kicker">Dirección · Guion · Arte</span>
          <p className="landing__hero-caption">Un universo de historias por contar.</p>
        </div>
      </section>

      <section className="landing__carousel" aria-label="Proyectos destacados">
        <ProjectCarousel proyectos={trabajos} />
      </section>

      <section className="landing__bio" id="bio">
        <div className="landing__bio-photo" aria-hidden="true">
          <img
            src={bioPic}
            alt="Foto de Nadia Islas"
          />
        </div>
        <div className="landing__bio-text">
          <h2>BIO</h2>
          <p>
            Directora, guionista y directora de arte. Ha dirigido los cortometrajes
            El Regreso (2024), con selecciones y galardones nacionales e internacionales;
            Deboón (2024), galardonado en Tuna Underground, Monstruos Fantástico y
            ZIPPFEST 2025, y Pelecho (2024), premiado por su actuación en Phantom Frames
            Film Festival y el Festival Internacional de Cine de Ensenada.
          </p>
          <p>
            Actualmente desarrolla su primer largometraje y un proyecto de animación
            stop-motion. Es project manager y directora creativa en «Themeyria Estudio»,
            estudio especializado en diseño y publicidad, además de desempeñarse como
            docente universitaria.
          </p>
        </div>
      </section>
    </>
  )
}
