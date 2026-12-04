/**
 * Datos personales del portfolio.
 *
 * Todo dato opcional que quede vacío (`null`) oculta su elemento en la interfaz:
 * así nunca aparecen enlaces rotos ni textos provisionales.
 */

export interface ProfilePhoto {
  /** Imagen por defecto (también la que lee el navegador sin soporte de srcset). */
  src: string
  /** Variantes por ancho real del archivo, en píxeles. */
  sources: { src: string; width: number }[]
  /** Dimensiones del archivo original: evitan saltos de maquetación. */
  width: number
  height: number
  alt: string
}

export interface SpokenLanguage {
  name: string
  level: string
}

export interface Profile {
  /** Nombre visible en la presentación y el pie. */
  name: string
  fullName: string
  brand: string
  role: string
  location: string
  summary: string
  /** «Sobre mí»: como máximo dos frases. */
  about: string
  spokenLanguages: SpokenLanguage[]
  siteUrl: string
  email: string | null
  githubUrl: string | null
  linkedinUrl: string | null
  photo: ProfilePhoto
}

export const profile: Profile = {
  name: 'David Mejías',
  fullName: 'David Mejías Martín',
  brand: 'code-deivid',
  role: 'Desarrollador frontend junior',
  location: 'Valencia, España',
  summary: 'Creo interfaces con Vue y TypeScript, con atención al diseño y al detalle.',
  about:
    'Mi formación en imagen y animación 3D aporta una mirada visual a mi trabajo como desarrollador frontend. Trabajo con Vue y TypeScript y sigo ampliando mis conocimientos de forma autodidacta.',
  // «Intermedio» tal como figura en el CV: sin convertirlo en un nivel certificado.
  spokenLanguages: [
    { name: 'Castellano', level: 'Nativo' },
    { name: 'Inglés', level: 'Intermedio' },
  ],
  siteUrl: 'https://code-deivid.com',
  email: 'davidredi2001@gmail.com',
  githubUrl: 'https://github.com/code-deivid',
  // Sin perfil verificado todavía: con `null` el enlace no se muestra.
  linkedinUrl: null,
  photo: {
    src: '/images/foto-perfil-1086.webp',
    sources: [
      { src: '/images/foto-perfil-720.webp', width: 720 },
      { src: '/images/foto-perfil-1086.webp', width: 1086 },
    ],
    width: 1086,
    height: 1448,
    alt: 'David Mejías sentado en su puesto de trabajo, en una oficina con ordenadores y grandes ventanales.',
  },
}

/*
 * CV en PDF. Basta con dejar un único archivo .pdf en src/assets/cv/:
 * si existe, aparece «Descargar CV» en la presentación y en el contacto;
 * si no, los enlaces desaparecen sin tocar el código.
 */
const cvFiles = import.meta.glob<string>('../assets/cv/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const cvUrl: string | null = Object.values(cvFiles)[0] ?? null

/** Nombre con el que se guarda el PDF al descargarlo. */
export const cvDownloadName = 'CV-David-Mejias.pdf'
