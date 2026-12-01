import { courses, education } from '../data/content'
import type { Study } from '../types'
import Reveal from './Reveal'

function CourseCard({ course }: { course: Study }) {
  const content = (
    <>
      {course.status && (
        <span className="mb-3 inline-block rounded-full bg-citronella px-3 py-1 text-xs font-bold uppercase text-negro">
          En curso
        </span>
      )}
      <h4 className="font-display text-lg uppercase">
        {course.title}
        {course.url && <span aria-hidden="true"> ↗</span>}
      </h4>
      <p className="mt-1 text-crema/70">
        {course.center} · {course.years}
      </p>
    </>
  )

  const classes =
    'block rounded-2xl border-2 border-crema/30 p-5 transition-colors'

  return course.url ? (
    <a
      href={course.url}
      target="_blank"
      rel="noreferrer"
      className={`${classes} hover:border-citronella`}
    >
      {content}
    </a>
  ) : (
    <div className={classes}>{content}</div>
  )
}

function Education() {
  return (
    <section id="formacion" className="bg-negro px-6 py-24 text-crema md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-[clamp(2.25rem,6vw,5rem)] uppercase leading-[0.85]">
            Formación
          </h2>
        </Reveal>

        {/* Línea de tiempo: del más reciente al más antiguo */}
        <ol className="ml-2 mt-12 border-l-2 border-crema/30">
          {education.map((study, index) => (
            <li
              key={study.id}
              className="relative pb-12 pl-8 last:pb-0 md:pl-12"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-1.5 size-4 rounded-full bg-citronella ring-4 ring-negro"
              />
              <Reveal delay={index * 0.1}>
                <p className="font-display text-sm text-citronella">
                  {study.years}
                </p>
                <h3 className="mt-1 font-display text-2xl uppercase md:text-4xl">
                  {study.title}
                </h3>
                <p className="mt-1 text-lg text-crema/70">{study.center}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Cursos cortos */}
        <Reveal>
          <h3 className="mt-20 font-display text-xl uppercase md:text-2xl">
            Cursos
          </h3>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {courses.map((course, index) => (
            <Reveal key={course.id} delay={index * 0.1}>
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education