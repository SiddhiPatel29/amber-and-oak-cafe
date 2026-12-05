import { useEffect, useRef, useState } from 'react'
import { shouldRevealImmediately } from './useReveal.js'

// Counts from 0 up to `target` once the element is at least half on screen.
// Returns [ref, value]: put ref on the element, display value inside it.
export function useCountUp(target, { duration = 1400 } = {}) {
    const ref = useRef(null)
    // Reduced motion / no IntersectionObserver: start on the final number.
    const [value, setValue] = useState(() =>
        shouldRevealImmediately() ? target : 0,
    )

    useEffect(() => {
        const element = ref.current
        if (!element || shouldRevealImmediately()) return

        let frame
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((entry) => entry.isIntersecting)) return
                observer.disconnect() // count once only

                let startTime
                const step = (now) => {
                    startTime ??= now // first frame = time zero
                    const progress = Math.min((now - startTime) / duration, 1)
                    const eased = 1 - Math.pow(1 - progress, 3) // fast start, slow finish
                    setValue(target * eased)
                    if (progress < 1) frame = requestAnimationFrame(step)
                }
                frame = requestAnimationFrame(step)
            },
            { threshold: 0.5 },
        )

        observer.observe(element)
        return () => {
            observer.disconnect()
            cancelAnimationFrame(frame) // stop mid-count if we leave the page
        }
    }, [target, duration])

    return [ref, value]
}