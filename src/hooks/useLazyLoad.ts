import { useEffect, useRef, useState } from 'react'

interface UseLazyLoadOptions {
  rootMargin?: string
  threshold?: number
}

/**
 * Hook customizado para lazy loading de imagens usando Intersection Observer
 * Carrega imagens apenas quando estão próximas de entrar na viewport
 */
export function useLazyLoad(options: UseLazyLoadOptions = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasIntersected, setHasIntersected] = useState(false)
  const targetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const target = targetRef.current
    if (!target) return

    // Se já intersectou uma vez, não precisa mais observar
    if (hasIntersected) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsIntersecting(true)
            setHasIntersected(true)
            // Uma vez que intersectou, não precisa mais observar
            observer.unobserve(entry.target)
          }
        })
      },
      {
        rootMargin: options.rootMargin || '400px', // Começa a carregar 400px antes de aparecer
        threshold: options.threshold || 0.01,
      }
    )

    observer.observe(target)

    return () => {
      observer.disconnect()
    }
  }, [hasIntersected, options.rootMargin, options.threshold])

  return { targetRef, isIntersecting, hasIntersected }
}
