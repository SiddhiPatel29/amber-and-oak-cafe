import { useEffect, useRef, useState } from 'react'

function shouldRevealImmediately() {
    const reducedMotion =
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    return reducedMotion || typeof IntersectionObserver === 'undefined'
}

export function useReveal({ threshold = 0.15, delay = 0 } = {}) {
    const ref = useRef(null)
    const [isVisible, setIsVisible] = useState(shouldRevealImmediately)

    useEffect(() => {
        const element = ref.current
        if (!element || isVisible) return

        let timer
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((entry) => entry.isIntersecting)) return
                observer.disconnect()
                timer = setTimeout(() => setIsVisible(true), delay)
            },
            { threshold },
        )

        observer.observe(element)
        return () => {
            observer.disconnect()
            clearTimeout(timer)
        }
    }, [threshold, delay, isVisible])

    return [ref, isVisible]
}