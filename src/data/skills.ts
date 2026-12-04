/**
 * Conocimientos y herramientas, tomados del CV.
 *
 * Sin niveles ni porcentajes: solo qué se usa. Las tecnologías que se atribuyen
 * a proyectos concretos están en projects.ts (Vue 3 y TypeScript en los tres).
 */

export interface SkillGroup {
  category: string
  items: string[]
}

/** Enfoque principal: se muestra primero y con más presencia. */
export const focusSkills: string[] = ['Vue 3', 'TypeScript', 'JavaScript']

/**
 * Conocimientos complementarios visibles de entrada. Los lenguajes del CV (Python y SQL)
 * se muestran junto a su uso: Python con el backend y SQL con las bases de datos.
 */
export const skillGroups: SkillGroup[] = [
  { category: 'Frontend', items: ['CSS', 'Sass', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Flask', 'Python'] },
  { category: 'Bases de datos', items: ['SQL', 'MongoDB', 'SQLite3'] },
  { category: 'Control de versiones', items: ['Git', 'GitHub'] },
]

/** Herramientas de desarrollo y diseño, dentro del desplegable «Más herramientas». */
export const moreTools: string[] = [
  'Visual Studio Code',
  'Figma',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Adobe After Effects',
  'Adobe Media Encoder',
]

/** IA aplicada al desarrollo, en una sola frase. */
export const aiUsage = 'Integro Claude Code y Agent Skills como apoyo en mi flujo de desarrollo.'
