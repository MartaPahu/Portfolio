import { useState } from 'react'
import { about, profile } from '../data/content'
import Education from './Education'
import Reveal from './Reveal'

function About() {
  // Si la foto aún no existe, se muestra un bloque oscuro en su lugar
  const [imageFailed, setImageFailed] = useState(false)

  // El enlace de LinkedIn solo sale cuando ya no es un texto de ejemplo
  const hasLinkedin = !profile.linkedin.startsWith('[')

  const buttonClass =
    'rounded-full border-2 border-negro px-6 py-3 font-display text-sm uppercase transition-colors hover:bg-negro hover:text-crema'

  return (
    <>
      <section id="sobre-mi" className="bg-crema px-6 py-24 text-negro md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-display text-[clamp(2.25rem,6vw,5rem)] uppercase leading-[0.85]">
              Sobre mí
            </h2>
          </Reveal>

          <div className="mt-12 grid items-center gap-10 md:grid-cols-2 md:gap-16">
            {/* Foto */}
            <Reveal>
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-negro">
                {imageFailed ? (
                  <div className="flex h-full items-center justify-center text-crema/60">
                    Foto pendiente
                  </div>
                ) : (
                  <img
                    src={about.photo}
                    alt="Retrato"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </Reveal>

            {/* Frases, bio y contacto */}
            <div>
              <div className="flex flex-col gap-4">
                {about.lines.map((line, index) => (
                  <Reveal key={index} delay={index * 0.15}>
                    <p className="font-serif text-3xl italic leading-none md:text-5xl">
                      {line}
                    </p>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.3}>
                <p className="mt-8 max-w-xl text-base leading-relaxed">
                  {about.bio}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={`mailto:${profile.email}`} className={buttonClass}>
                    Correo
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonClass}
                  >
                    GitHub ↗
                  </a>
                  {hasLinkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonClass}
                    >
                      LinkedIn ↗
                    </a>
                  )}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Ficha de datos rápidos: cada " · " pasa a una línea nueva */}
          <dl className="mx-auto mt-16 grid max-w-3xl gap-4 md:grid-cols-2">
            {about.facts.map((fact, index) => (
              <Reveal key={fact.id} delay={index * 0.1} className="h-full">
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border-2 border-negro px-5 py-8 text-center">
                  <dt className="text-xs font-bold uppercase tracking-widest">
                    {fact.label}
                  </dt>
                  <dd className="mt-4 font-body text-xl font-black leading-snug">
                    {fact.value.split(' · ').map((item) => (
                      <span key={item} className="block">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Frase destacada */}
      <section className="bg-citronella px-6 py-20 text-negro md:px-12">
        <figure className="mx-auto max-w-4xl text-center">
          <Reveal>
            <blockquote className="text-balance font-serif text-3xl italic leading-tight md:text-5xl">
              “{about.quote}”
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <figcaption className="mt-8 font-display text-sm uppercase tracking-widest md:text-base">
              {about.quoteSource}
            </figcaption>
          </Reveal>
        </figure>
      </section>

      <Education />
    </>
  )
}

export default About