import type { Directive } from 'vue'

/**
 * `v-reveal`: el elemento aparece con un fundido corto la primera vez que entra en pantalla.
 *
 * El contenido es visible por defecto. La clase `reveal`, que lo oculta hasta que se ve,
 * solo se añade si el navegador tiene IntersectionObserver y el usuario no ha pedido
 * reducir el movimiento. Lo que ya ha quedado por encima de la ventana se muestra al
 * instante, lo visible al cargar nunca se oculta y antes de imprimir se muestra todo: nada se
 * queda oculto esperando al observador.
 */

let observer: IntersectionObserver | null = null
const pendingElements = new Set<HTMLElement>()

function reveal(element: HTMLElement) {
  element.classList.add('is-revealed')
  pendingElements.delete(element)
  observer?.unobserve(element)
}

function getObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const isAboveViewport = entry.boundingClientRect.bottom < 0
          if (entry.isIntersecting || isAboveViewport) reveal(entry.target as HTMLElement)
        }
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0 },
    )
    window.addEventListener('beforeprint', () => pendingElements.forEach(reveal))
  }
  return observer
}

function canAnimate(): boolean {
  return (
    typeof window !== 'undefined' &&
    'IntersectionObserver' in window &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  )
}

export const vReveal: Directive<HTMLElement> = {
  mounted(element) {
    // Lo que ya se ve al cargar no se oculta: solo aparece lo que está por debajo.
    if (!canAnimate() || element.getBoundingClientRect().top < window.innerHeight) return
    element.classList.add('reveal')
    pendingElements.add(element)
    getObserver().observe(element)
  },
  unmounted(element) {
    pendingElements.delete(element)
    observer?.unobserve(element)
  },
}
