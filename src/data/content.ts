import type {
  About,
  CodeProject,
  Example,
  NavLink,
  Profile,
  Project,
  Service,
  Study,
  Tool,
} from '../types'

// Añade la ruta base de la web (en local "/", publicada "/Portfolio/").
// Las rutas se escriben SIN barra inicial: asset('projects/foto.png')
const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`
// Convierte una carpeta + nº de páginas en la lista page-01.jpg … page-NN.jpg
const pageFiles = (folder: string, count: number, ext = 'jpg'): string[] =>
  Array.from({ length: count }, (_, index) =>
    asset(`${folder}/page-${String(index + 1).padStart(2, '0')}.${ext}`),
  )

export const profile: Profile = {
  name: 'Marta Patrón',
  role: 'Diseñadora Multimedia',
  headline: 'Comunicación, código y diseño',
  intro: 'Que se vea bien y funcione mejor.',
  bio: 'Soy diseñadora multimedia y trabajo entre el diseño editorial, la fotografía y el desarrollo. Me gusta que cada pieza tenga sentido de principio a fin. Busco proyectos donde diseño y código vayan de la mano.',
  email: 'martaph96@mail.com',
  github: 'https://github.com/MartaPahu',
  linkedin: 'https://www.linkedin.com/in/marta-patron/',
}

// (Ya no se usa: el menú vive ahora en navigation.ts. Se puede borrar.)
export const navLinks: NavLink[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Qué hago', href: '#que-hago' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Contacto', href: '#contacto' },
]

// Lo que se leerá en la barra negra en movimiento.
// Cámbialo, añade o quita lo que quieras.
export const skills: string[] = [
  'Periodismo',
  'Diseño editorial',
  'Diseño UI/UX',
  'Desarrollo Full Stack',
  'Fotografía',
]

export const projects: Project[] = [
  {
    id: 1,
    title: 'Plataforma de formación',
    category: 'Desarrollo full stack',
    points: [
      'Desarrollé el módulo de ejercicios: quiz, laboratorios guiados y retos CTF',
      'React, .NET Core y SQL Server',
      'Integración completa de front y back en un equipo de unas 8 personas',
    ],
    tag: 'Prácticas en Mercanza',
    image: asset('projects/mzformacion.jpeg'),
    color: 'citronella',
  },
  {
    id: 2,
    title: 'Escena Sur',
    category: 'Branding y web',
    points: [
      'Creé la identidad de un medio cultural del sur de España: logotipo, paleta, tipografía y tono de voz',
      'Illustrator, InDesign y WordPress',
      'Manual de marca completo y web en desarrollo',
    ],
    tag: 'Proyecto de curso',
    image: asset('projects/escenasur.png'),
    color: 'cuero',
  },
  {
    id: 3,
    title: 'Videoclub',
    category: 'Aplicación Web',
    points: [
      'Recomienda una película dirigida por una mujer según tu estado de ánimo',
      '20 películas de directoras españolas en 4 perfiles emocionales',
      'Python + Flask, MySQL, TMDb y YouTube',
    ],
    tag: 'Full Stack',
    image: asset('projects/videoclub.png'),
    color: 'crema',
  },
]

export const services: Service[] = [
  {
    id: 1,
    title: 'Desarrollo',
    description: 'Programo webs y aplicaciones con React, .NET y Python.',
  },
  {
    id: 2,
    title: 'Diseño',
    description: 'Diseño identidades de marca y piezas editoriales.',
  },
  {
    id: 3,
    title: 'Periodismo',
    description: 'Escribo claro y cuento lo importante sin rodeos.',
  },
]

export const about: About = {
  photo: asset('about/marta.png'),
  // Las tres frases cortas que salen en la portada
  lines: [
    'Diseñadora multimedia.',
    'Programo lo que diseño.',
    'Fotografío lo que me inspira.',
  ],
  bio: 'Periodista de formación, diseñadora y desarrolladora en progreso. Curiosa y autodidacta, de las que no paran hasta que consiguen entender algo y hacer que funcione. La música y el cine suelen ser mi fuente de inspiración: de ahí salen el ritmo, el plano y el encuadre de lo que hago.',
  quote: 'Una es más auténtica cuanto más se parece a lo que ha soñado de sí misma.',
  quoteSource: 'La Agrado · Todo sobre mi madre',
  // La ficha de datos rápidos
  facts: [
    { id: 1, label: 'Ubicación', value: 'Andalucía' },
    {
      id: 2,
      label: 'Idiomas',
      value: 'Español (nativo) · Inglés B2',
    },
  ],
}

export const tools: Tool[] = [
  { id: 1, name: 'Illustrator', short: 'Ai' },
  { id: 2, name: 'InDesign', short: 'Id' },
  { id: 3, name: 'Photoshop', short: 'Ps' },
  { id: 4, name: 'Premiere', short: 'Pr' },
  { id: 5, name: 'Lightroom', short: 'Lr' },
  { id: 6, name: 'Figma', short: 'Fg' },
  { id: 7, name: 'Canva', short: 'Cv' },
  { id: 8, name: 'GitHub', short: 'Gh' },
  { id: 9, name: 'HTML5', short: 'H5' },
  { id: 10, name: 'CSS', short: 'Cs' },
  { id: 11, name: 'React', short: 'Re' },
  { id: 12, name: 'Python', short: 'Py' },
]

export const examples: Example[] = [
  // Libro de marca
  {
    id: 9,
    title: 'Escena Sur',
    tool: 'Adobe InDesign',
    caption: 'Manual de marca de un medio cultural',
    aspect: 'auto',
    book: {
      pages: pageFiles('publications/escena-sur', 26),
    },
  },
  // Vídeos
  {
    id: 1,
    title: 'Granada 2031',
    tool: 'Adobe Premiere',
    caption:
      'Para el diario Granada Hoy (Grupo Joly) · Montaje en vertical con motivo de la elección de Granada como capital de la cultura para 2031.',
    media: asset('examples/vertical-diario.mp4'),
    sound: true,
    poster: asset('examples/fotograma-1.png'),
    aspect: 'vertical',
  },
  {
    id: 2,
    title: 'Horizontal a vertical',
    tool: 'Adobe Premiere',
    caption: 'Reencuadre a formato 9:16',
    youtube: 'IM6OO3m1ks4',
  },
  // Illustrator
  {
    id: 6,
    title: 'Logo en tote bag',
    tool: 'Adobe Illustrator',
    caption: 'Mockup de logotipo sobre tote bag',
    media: asset('examples/mockup-tote.jpg'),
    aspect: 'wide',
  },
  {
    id: 7,
    title: 'MStudio',
    tool: 'Adobe Illustrator',
    caption: 'Logotipo de marca',
    media: asset('examples/logo-mstudio.png'),
    aspect: 'video',
    fit: 'contain',
  },
  {
    id: 8,
    title: 'El Meridiano',
    tool: 'Adobe Illustrator',
    caption: 'Portada de revista semanal',
    media: asset('examples/portada-el-meridiano.jpg'),
    aspect: 'a4',
  },
{
  id: 10,
    title: 'Logo Camino de Santiago',
    tool: 'Adobe Illustrator',
    caption: 'Creación del logo del camino',
    media: asset('examples/camino-de-santiago.png'),
    aspect: 'wide',
  },
  // Photoshop
  {
    id: 3,
    title: 'Copa del Mundo en Netflix',
    tool: 'Adobe Photoshop',
    caption: 'Montaje con el trofeo y el logotipo sobre fondo negro',
    media: asset('examples/copa-del-mundo-netflix.jpg'),
    aspect: 'auto',
  },
  {
    id: 4,
    title: 'Betis vs Barça · Cartel',
    tool: 'Adobe Photoshop',
    caption: 'Cartel de partido de LaLiga',
    media: asset('examples/cartel-betis-barca.jpg'),
    aspect: 'auto',
  },
  {
    id: 5,
    title: 'Betis vs Barça · Resultado',
    tool: 'Adobe Photoshop',
    caption: 'Gráfico de resultado final de partido',
    media: asset('examples/resultado-betis-barca.jpg'),
    aspect: 'auto',
  },
]
// Del más reciente al más antiguo
export const education: Study[] = [
  {
    id: 1,
    title: 'Desarrollo de productos editoriales multimedia',
    center: 'Alborán Formación',
    years: '2026',
  },
  {
    id: 2,
    title: 'Grado Superior en Desarrollo de Aplicaciones Multiplataforma',
    center: 'The Power Academy Madrid',
    years: '2024 – 2026',
  },
  {
    id: 3,
    title: 'Máster en Desarrollo de Aplicaciones Web',
    center: 'The Power Academy Madrid',
    years: '2024',
  },
  {
    id: 4,
    title: 'Grado en Periodismo',
    center: 'Universidad de Sevilla',
    years: '2015 – 2020',
  },
]

export const courses: Study[] = [
  {
    id: 1,
    title: 'Google Prompting Essentials',
    center: 'Google · Coursera',
    years: '2026',
  },
  {
    id: 2,
    title: 'Google UX Design',
    center: 'Google · Coursera',
    years: '2026',
  },
{
  id: 3,
    title: 'Marketing Digital: Diseño Web, Herramientas, Estrategias y Gestión',
    center: 'Adams formación',
    years: '2026',
  },
]

export const codeProjects: CodeProject[] = [
  {
    id: 1,
    title: 'Videoclub',
    summary:
      'Recomienda una película dirigida por una mujer según tu estado de ánimo.',
    role: 'Desarrollo full stack',
    stack: ['Python', 'Flask', 'MySQL', 'TMDb API', 'YouTube API'],
    repo: 'https://github.com/MartaPahu/videoclub_app',
    demo: 'https://videoclubapp-production.up.railway.app/',
  },
  {
    id: 2,
    title: 'Plataforma de formación',
    summary:
      'Módulo de ejercicios de una plataforma de formación: quiz, laboratorios guiados y retos CTF (Capture The Flag, pruebas de seguridad).',
    role: 'Prácticas en equipo de unas 8 personas',
    stack: ['React', '.NET Core', 'SQL Server'],
    note: 'Código privado · prácticas en empresa',
  },
  {
    id: 3,
    title: 'Marta Patrón Portfolio',
    summary:
      'Web personal con galería filtrable, visor de libro y animaciones.',
    role: 'Diseño y desarrollo completos',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Vite'],
    repo: 'https://github.com/MartaPahu/Portfolio',
    demo: 'https://martapahu.github.io/Portfolio/',
  },
  {
    id: 4,
    title: 'Escena Sur',
    summary:
      'Web del medio cultural Escena Sur, montada en WordPress con php.',
    role: 'Identidad de marca y desarrollo web',
    stack: ['WordPress', 'PHP', 'HTML'],
    note: 'Web en desarrollo',
    demo: 'https://escenasur.site.je/',
  },
]