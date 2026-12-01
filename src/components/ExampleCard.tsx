import { useState } from 'react'
import type { Example } from '../types'

interface ExampleCardProps {
  example: Example
  // Se llama al pulsar una pieza que es un libro (tiene "book")
  onOpenBook?: (example: Example) => void
}

// La forma del recuadro según el "aspect" del ejemplo
const ASPECTS: Record<NonNullable<Example['aspect']>, string> = {
  wide: 'aspect-[4/3]',
  square: 'aspect-square',
  tall: 'aspect-[3/4]',
  video: 'aspect-video', // 16:9, horizontal
  vertical: 'aspect-[9/16]', // vídeo vertical
  a4: 'aspect-[210/297]', // proporción de folio: portadas, carteles
  auto: '', // la forma de la propia imagen
}

// Dirección del reproductor de Facebook para una publicación
const facebookSrc = (url: string): string =>
  `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=560&t=0`

function ExampleCard({ example, onOpenBook }: ExampleCardProps) {
  // La "memoria" de la tarjeta: ¿ha fallado el archivo? ¿se ha pulsado play?
  const [failed, setFailed] = useState(false)
  const [playing, setPlaying] = useState(false)

  // Si es un libro y no tiene imagen propia, la portada es su primera página
  const media = example.media ?? example.book?.pages[0] ?? ''
  // Si termina en .mp4 o .webm es un vídeo propio; si no, una imagen
  const isVideo = /\.(mp4|webm)$/i.test(media)

  // YouTube y Facebook son 16:9 salvo que indiques otra forma
  const external = example.youtube ?? example.facebook
  const aspect = ASPECTS[example.aspect ?? (external ? 'video' : 'wide')]

  // contain: la imagen entera, con margen y sobre fondo blanco (logos)
  const contain = example.fit === 'contain'
  // auto: la tarjeta toma la altura natural de la imagen
  const natural = example.aspect === 'auto'

  const mediaClass =
    'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'

  let imageClass = mediaClass
  if (contain) {
    imageClass =
      'h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105'
  } else if (natural) {
    imageClass =
      'block h-auto w-full transition-transform duration-500 group-hover:scale-105'
  }

  const playButton = (notice?: string) => (
    <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-citronella pl-1 text-2xl text-negro transition-transform group-hover:scale-110">
        ▶
      </span>
      {notice && (
        <span className="rounded-full bg-negro/70 px-3 py-1 text-xs text-crema">
          {notice}
        </span>
      )}
    </span>
  )

  const renderMedia = () => {
    // 1. YouTube: portada con botón; el reproductor se carga al pulsar
    if (example.youtube) {
      if (playing) {
        return (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${example.youtube}?autoplay=1&rel=0&playsinline=1`}
            title={example.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full"
          />
        )
      }
      return (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Reproducir: ${example.title}`}
          className="relative block h-full w-full"
        >
          <img
            src={
              example.poster ??
              `https://i.ytimg.com/vi/${example.youtube}/hqdefault.jpg`
            }
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
            className={mediaClass}
          />
          {playButton()}
        </button>
      )
    }

    // 2. Facebook: portada propia con botón; el reproductor se carga al pulsar
    if (example.facebook) {
      if (playing) {
        return (
          <iframe
            src={facebookSrc(example.facebook)}
            title={example.title}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0 bg-negro"
          />
        )
      }
      return (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Reproducir: ${example.title}`}
          className="relative block h-full w-full"
        >
          {example.poster && (
            <img
              src={example.poster}
              alt=""
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
              className={mediaClass}
            />
          )}
          {playButton('Al reproducir se carga Facebook')}
        </button>
      )
    }

    // 3. El archivo no existe todavía
    if (failed || !media) {
      return (
        <div
          className={`flex items-center justify-center ${
            natural ? 'min-h-48' : 'h-full'
          } ${contain ? 'text-negro/60' : 'text-crema/60'}`}
        >
          Ejemplo pendiente
        </div>
      )
    }

    // 4. Libro: portada con pastilla; al pulsar se abre el visor
    if (example.book) {
      return (
        <button
          type="button"
          onClick={() => onOpenBook?.(example)}
          aria-label={`Abrir el libro: ${example.title}`}
          className="relative block h-full w-full cursor-pointer"
        >
          <img
            src={media}
            alt={`Portada de ${example.title}`}
            loading="lazy"
            onError={() => setFailed(true)}
            className={imageClass}
          />
          <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-negro/85 px-3 py-1 text-xs font-bold uppercase text-crema transition-colors group-hover:bg-citronella group-hover:text-negro">
            Libro · {example.book.pages.length} págs →
          </span>
        </button>
      )
    }

    // 5. Vídeo propio: con sonido y controles, o bucle mudo
    if (isVideo) {
      return example.sound ? (
        <video
          src={media}
          poster={example.poster}
          controls
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <video
          src={media}
          poster={example.poster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          className={mediaClass}
        />
      )
    }

    // 6. Imagen o GIF
    return (
      <img
        src={media}
        alt={example.title}
        loading="lazy"
        onError={() => setFailed(true)}
        className={imageClass}
      />
    )
  }

  return (
    <article className="group">
      <div
        className={`relative overflow-hidden rounded-2xl ${
          contain ? 'bg-white' : 'bg-cuero'
        } ${aspect}`}
      >
        {renderMedia()}

        {/* pointer-events-none: la etiqueta no tapa los botones ni los controles */}
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-citronella px-3 py-1 text-xs font-bold uppercase text-negro">
          {example.tool}
        </span>
      </div>

      <h3 className="mt-4 font-display text-xl uppercase">{example.title}</h3>
      <p className="mt-1 text-crema/70">{example.caption}</p>

      {/* Enlace al original: crédito, y reserva si el reproductor falla */}
      {example.facebook && (
        <a
          href={example.facebook}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-block text-sm font-bold uppercase underline decoration-citronella underline-offset-4 hover:text-citronella"
        >
          Ver en Facebook ↗
        </a>
      )}
    </article>
  )
}

export default ExampleCard