import { useEffect } from 'react'

// The water-ripple on buttons. ONE listener for the whole page: a click on (or
// inside) anything with the class "ripple" makes a circle grow from the
// pointer, and the browser's animation-end event removes it again.
export function useRipple() {
    useEffect(() => {
        const onClick = (e) => {
            const reducedMotion =
                window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
            const button = e.target.closest?.('.ripple')
            if (!button || reducedMotion) return

            const rect = button.getBoundingClientRect()
            const size = Math.max(rect.width, rect.height)
            // e.detail is 0 for keyboard "clicks" (Enter/Space): start from the centre.
            const x = e.detail === 0 ? rect.width / 2 : e.clientX - rect.left
            const y = e.detail === 0 ? rect.height / 2 : e.clientY - rect.top

            const ripple = document.createElement('span')
            ripple.className = 'ripple-effect'
            ripple.style.width = ripple.style.height = `${size}px`
            ripple.style.left = `${x - size / 2}px`
            ripple.style.top = `${y - size / 2}px`
            button.appendChild(ripple)
            ripple.addEventListener('animationend', () => ripple.remove())
        }

        document.addEventListener('click', onClick)
        return () => document.removeEventListener('click', onClick)
    }, [])
}