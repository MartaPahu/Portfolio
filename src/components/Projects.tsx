import { Link } from 'react-router-dom'
import { projects } from '../data/content'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'

function Projects() {
  return (
    <section
      id="proyectos"
      className="overflow-hidden bg-negro px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-[clamp(2.25rem,6vw,5rem)] uppercase leading-[0.85] text-crema">
            Proyectos
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col gap-6">
          {projects.map((project) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* Lleva a la página con las cuatro categorías */}
        <Reveal>
          <div className="mt-12 flex justify-center">
            <Link
              to="/proyectos"
              className="group inline-flex items-center gap-3 rounded-full bg-citronella px-8 py-4 font-display text-sm uppercase text-negro transition-transform hover:scale-105"
            >
              Ver más proyectos
              <span
                aria-hidden="true"
                className="text-xl transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Projects