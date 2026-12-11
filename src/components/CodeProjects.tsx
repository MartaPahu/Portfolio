import { codeProjects } from '../data/content'
import Reveal from './Reveal'

function CodeProjects() {
  return (
    <div>
      <p className="font-serif text-2xl italic md:text-3xl">
        Proyectos que he realizado.
      </p>

      <div className="mt-10 flex flex-col gap-6">
        {codeProjects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.1}>
            <article className="rounded-3xl border-2 border-crema/30 p-6 transition-colors hover:border-citronella md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl uppercase md:text-4xl">
                  {project.title}
                </h3>
                {project.note && (
                  <span className="rounded-full border border-crema/40 px-3 py-1 text-xs uppercase tracking-wide text-crema/80">
                    {project.note}
                  </span>
                )}
              </div>

              <p className="mt-4 max-w-2xl text-lg">{project.summary}</p>
              <p className="mt-2 text-crema/70">{project.role}</p>

              {/* Tecnologías */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-citronella px-3 py-1 text-xs font-bold uppercase text-negro"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Enlaces: solo salen los que existen */}
              {(project.repo || project.demo) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-citronella px-6 py-3 font-display text-sm uppercase text-negro transition-transform hover:scale-105"
                    >
                      Demo ↗
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border-2 border-crema/40 px-6 py-3 font-display text-sm uppercase transition-colors hover:border-crema"
                    >
                      Código ↗
                    </a>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default CodeProjects