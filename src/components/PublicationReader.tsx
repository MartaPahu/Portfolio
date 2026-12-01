import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

interface PublicationReaderProps {
  publication: { title: string; pages: string[]; pdf?: string }
  onClose: () => void
}

type Mode = 'book' | 'scroll'

// Proporción de las páginas (A4 apaisado exportado a 1600 × 1132 px)
const RATIO = 1600 / 1132
const SWIPE = 60

// Cómo entra y sale cada hoja según la dirección (1 = adelante, -1 = atrás)
const leaf = {
  enter: (dir: number) =>
    dir > 0
      ? { rotateY: 0, zIndex: 0, opacity: 1 }
      : { rotateY: -100, zIndex: 10, opacity: 1 },
  center: {
    rotateY: 0,
    zIndex: 5,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as const },
  },
  exit: (dir: number) =>
    dir > 0
      ? {
          rotateY: -100,
          zIndex: 10,
          opacity: 1,
          transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as const },
        }
      : {
          rotateY: 0,
          zIndex: 0,
          opacity: 1,
          transition: { duration: 0.01, delay: 0.7 },
        },
}

export default function PublicationReader({
  publication,
  onClose,
}: PublicationReaderProps) {
  const { pages, title, pdf } = publication
  const total = pages.length

  const [page, setPage] = useState(0)
  const [dir, setDir] = useState(1)
  const [mode, setMode] = useState<Mode>('book')
  const [failed, setFailed] = useState<Set<number>>(new Set())
  const thumbs = useRef<(HTMLButtonElement | null)[]>([])

  const goTo = useCallback(
    (next: number) => {
      if (next < 0 || next >= total || next === page) return
      setDir(next > page ? 1 : -1)
      setPage(next)
    },
    [page, total],
  )
  const next = useCallback(() => goTo(page + 1), [goTo, page])
  const prev = useCallback(() => goTo(page - 1), [goTo, page])

  const markFailed = (index: number) =>
    setFailed((current) => new Set(current).add(index))

  // Teclado: Esc cierra, flechas pasan página
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (mode !== 'book') return
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, next, onClose, prev])

  // Bloquea el scroll de la web de fondo mientras está abierto
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  // Precarga la página anterior y la siguiente
  useEffect(() => {
    ;[page - 1, page + 1].forEach((index) => {
      if (pages[index]) new Image().src = pages[index]
    })
  }, [page, pages])

  // Mantiene la miniatura activa a la vista
  useEffect(() => {
    thumbs.current[page]?.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: 'smooth',
    })
  }, [page])

  const pageLabel = String(page + 1).padStart(2, '0')

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-negro/80 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        className="flex h-[min(88svh,780px)] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-crema"
        initial={{ y: 40, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 40, scale: 0.96, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Cabecera */}
        <header className="flex items-center gap-2 px-4 py-3 sm:px-6">
          <h3 className="min-w-0 flex-1 truncate font-display text-sm uppercase sm:text-base">
            {title}
          </h3>

          <div className="flex rounded-full bg-negro/10 p-1 text-xs font-medium">
            {(['book', 'scroll'] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setMode(value)}
                aria-pressed={mode === value}
                className={`rounded-full px-3 py-1 transition-colors ${
                  mode === value ? 'bg-negro text-crema' : 'text-negro'
                }`}
              >
                {value === 'book' ? 'Libro' : 'Deslizar'}
              </button>
            ))}
          </div>

          {pdf && (
            <a
              href={pdf}
              download
              className="hidden rounded-full border border-negro/30 px-3 py-1.5 text-xs font-medium hover:bg-negro hover:text-crema sm:block"
            >
              PDF ↓
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="grid size-8 place-items-center rounded-full bg-negro text-crema"
          >
            ✕
          </button>
        </header>

        {mode === 'book' ? (
          <>
            {/* Libro */}
            <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 sm:px-6">
              <button
                type="button"
                onClick={prev}
                disabled={page === 0}
                aria-label="Página anterior"
                className="hidden size-10 shrink-0 place-items-center rounded-full bg-negro text-crema transition-opacity disabled:opacity-20 sm:grid"
              >
                ←
              </button>

              <motion.div
                className="relative w-full"
                style={{
                  aspectRatio: String(RATIO),
                  maxWidth: `min(100%, calc((min(88svh, 780px) - 11rem) * ${RATIO}))`,
                  // 'pan-y': el dedo sigue pudiendo hacer scroll vertical
                  // y el gesto horizontal pasa página
                  touchAction: 'pan-y',
                }}
                onPanEnd={(_, info) => {
                  if (info.offset.x < -SWIPE) next()
                  if (info.offset.x > SWIPE) prev()
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{ perspective: 1800 }}
                >
                  <AnimatePresence initial={false} custom={dir}>
                    <motion.div
                      key={page}
                      custom={dir}
                      variants={leaf}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="absolute inset-0 overflow-hidden rounded-md bg-white shadow-2xl"
                      style={{
                        transformOrigin: 'left center',
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      {failed.has(page) ? (
                        <div className="grid h-full place-items-center bg-cuero p-6 text-center text-sm text-crema">
                          Falta la página {pageLabel}
                        </div>
                      ) : (
                        <img
                          src={pages[page]}
                          alt={`${title}, página ${page + 1} de ${total}`}
                          draggable={false}
                          onError={() => markFailed(page)}
                          className="h-full w-full select-none object-contain"
                        />
                      )}

                      {/* Lomo del libro */}
                      <span className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-negro/25 to-transparent" />

                      {/* Zonas de clic: izquierda atrás, derecha adelante */}
                      <button
                        type="button"
                        aria-label="Página anterior"
                        onClick={prev}
                        className="absolute inset-y-0 left-0 w-1/4 cursor-w-resize"
                      />
                      <button
                        type="button"
                        aria-label="Página siguiente"
                        onClick={next}
                        className="absolute inset-y-0 right-0 w-1/4 cursor-e-resize"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>

              <button
                type="button"
                onClick={next}
                disabled={page === total - 1}
                aria-label="Página siguiente"
                className="hidden size-10 shrink-0 place-items-center rounded-full bg-negro text-crema transition-opacity disabled:opacity-20 sm:grid"
              >
                →
              </button>
            </div>

            {/* Pie: progreso + miniaturas */}
            <footer className="px-4 pb-3 pt-2 sm:px-6">
              <div className="mb-2 flex items-center gap-3 text-xs">
                <span className="tabular-nums">
                  {pageLabel} / {String(total).padStart(2, '0')}
                </span>
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-negro/15">
                  <motion.div
                    className="h-full bg-negro"
                    animate={{ width: `${((page + 1) / total) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {pages.map((src, index) => (
                  <button
                    key={src}
                    ref={(element) => {
                      thumbs.current[index] = element
                    }}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Ir a la página ${index + 1}`}
                    aria-current={index === page}
                    className={`h-10 shrink-0 overflow-hidden rounded border-2 transition-all ${
                      index === page
                        ? 'border-negro'
                        : 'border-transparent opacity-50 hover:opacity-100'
                    }`}
                    style={{ aspectRatio: String(RATIO) }}
                  >
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </footer>
          </>
        ) : (
          /* Modo deslizar: todas las páginas de arriba abajo */
          <div className="min-h-0 flex-1 overflow-y-auto bg-negro/5 px-3 pb-6 sm:px-8">
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              {pages.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt={`${title}, página ${index + 1} de ${total}`}
                  loading="lazy"
                  draggable={false}
                  onError={() => markFailed(index)}
                  className="w-full rounded-md bg-white shadow-lg"
                  style={{ aspectRatio: String(RATIO) }}
                />
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}