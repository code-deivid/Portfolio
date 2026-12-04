/**
 * Proyectos de la galería, en este orden. Para añadir uno basta con añadir su objeto
 * aquí y sus capturas en public/images/projects/: la galería no depende de la cantidad.
 * Al cargar se activa el del medio, para que haya vecinos a ambos lados.
 *
 * Las capturas están en public/images/projects/ en dos anchos (1200 y 2400 px)
 * y todas comparten la proporción 1440 × 900 de la ventana en que se tomaron.
 */

export interface ProjectImage {
  sources: { src: string; width: number }[]
  width: number
  height: number
  alt: string
}

export interface Project {
  id: string
  name: string
  url: string
  /** Aviso visible junto al nombre, p. ej. para proyectos no oficiales. */
  notice: string | null
  /** Aclaración que acompaña al aviso (relación con la marca, etc.). */
  noticeDetail: string | null
  /** Una sola frase breve. */
  description: string
  technologies: string[]
  image: ProjectImage
}

const screenshotSize = { width: 2400, height: 1500 }

function screenshotSources(fileName: string) {
  return [1200, 2400].map((width) => ({
    src: `/images/projects/${fileName}-${width}.webp`,
    width,
  }))
}

export const projects: Project[] = [
  {
    id: 'welovefonts',
    name: 'WeLoveFonts',
    url: 'https://we-love-fonts.vercel.app/',
    notice: null,
    noticeDetail: null,
    description:
      'Estilos de texto para copiar, análisis en tiempo real y conversión entre formatos.',
    technologies: ['Vue 3', 'TypeScript'],
    image: {
      ...screenshotSize,
      sources: screenshotSources('welovefonts'),
      alt: 'Portada de WeLoveFonts: titular «Convierte tu texto a cualquier estilo», campo para escribir el texto y filtros de estilos.',
    },
  },
  {
    id: 'casa-fidel',
    name: 'Casa Fidel',
    url: 'https://casa-fidel-san-vitero.vercel.app/',
    notice: null,
    noticeDetail: null,
    description:
      'Web de restaurante con carta, galería e información práctica, disponible en varios idiomas.',
    technologies: ['Vue 3', 'TypeScript'],
    image: {
      ...screenshotSize,
      sources: screenshotSources('casa-fidel'),
      alt: 'Portada de Casa Fidel: titular «El sabor de Aliste, a fuego lento», botones para reservar y ver la carta, y la fachada del restaurante.',
    },
  },
  {
    id: 'carrefour-alfafar',
    name: 'Carrefour Alfafar',
    url: 'https://carrefour-alfafar.vercel.app/',
    notice: 'Proyecto personal · No oficial',
    noticeDetail: 'Sin encargo ni relación comercial con Carrefour.',
    description:
      'Propuesta personal para explorar las tiendas, los servicios y la historia del centro comercial.',
    technologies: ['Vue 3', 'TypeScript'],
    image: {
      ...screenshotSize,
      sources: screenshotSources('carrefour-alfafar'),
      alt: 'Portada de la propuesta para Carrefour Alfafar: titular «50 años, formando parte de tu historia» sobre una foto azulada del edificio.',
    },
  },
]
