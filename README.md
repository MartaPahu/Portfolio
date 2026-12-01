# Portfolio · Marta Patrón

Portfolio personal de diseño multimedia, código y comunicación. Está hecho a mano con TypeScript para que se vea y funcione bien.

🔗 **Web:** https://martapahu.github.io/Portfolio/

## Qué incluye

- **Portada** con marquesina, retícula que sigue al cursor y menú de tarjetas en móvil.
- **Proyectos**, con una página por categoría (Código, Diseño, Fotografía, Copy).
- **Galería de Diseño** con filtros por programa, vídeos (propios, YouTube y Facebook) e imágenes de formatos distintos.
- **Visor de libro** para el manual de marca de Escena Sur: pasa página con efecto 3D o se desliza de arriba abajo. Funciona con teclado, clic, arrastre y miniaturas.
- **Sobre mí** con una línea de tiempo de formación y cursos.

## Tecnologías

| Para qué | Qué uso |
| --- | --- |
| Base | [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript |
| Estilos | [Tailwind CSS](https://tailwindcss.com/) v4 |
| Animaciones | [Motion](https://motion.dev/) |
| Rutas | React Router |
| Publicación | GitHub Pages + GitHub Actions |

## Cómo ejecutarlo en local

Necesitas [Node.js](https://nodejs.org/) instalado.

```bash
npm install      # instala las dependencias
npm run dev      # arranca la web en local
```

Después abre la dirección que aparece en el terminal. Incluye `/Portfolio/` al final, porque la web está configurada para publicarse en esa ruta.

Otros comandos:

```bash
npm run build    # genera la versión final en dist/
npm run preview  # prueba esa versión final en local
```

## Estructura

```
public/            Imágenes, vídeos y páginas de los libros
src/
├─ components/     Piezas reutilizables (tarjetas, galería, visor de libro…)
├─ pages/          Una por ruta (Diseño, categorías, 404…)
├─ data/           Contenido de la web: content.ts y navigation.ts
└─ types/          Tipos de TypeScript
```

## Cómo añadir contenido

Todo el texto y los archivos se declaran en `src/data/content.ts`, sin tocar los componentes.

- **Un ejemplo de diseño:** añade un objeto a `examples`.
- **Un libro:** añade un ejemplo con el campo `book` y sube sus páginas a `public/publications/<nombre>/` como `page-01.jpg`, `page-02.jpg`…
- **Una formación o curso:** añade un objeto a `education` o a `courses`.

## Publicación

Cada `push` a `main` ejecuta el workflow de `.github/workflows/deploy.yml`, que compila la web y la publica en GitHub Pages. El flujo copia `index.html` como `404.html` para que los enlaces directos a páginas internas funcionen.

## Créditos

- Componentes adaptados a TypeScript de [React Bits](https://reactbits.dev/): `Crosshair` y `CardNav`.
- Tipografías: Archivo Black, DM Sans e Instrument Serif.

## Aviso

Algunas piezas se hicieron para terceros (medios de comunicación, marcas o clubes) o usan sus logotipos. Pertenecen a sus propietarios y se muestran solo como muestra de mi trabajo.

## Contacto

**Marta Patrón** · Diseñadora multimedia
✉️ martaph96@mail.com · [GitHub](https://github.com/MartaPahu)
<!-- [Añade tu LinkedIn cuando tengas la URL] -->