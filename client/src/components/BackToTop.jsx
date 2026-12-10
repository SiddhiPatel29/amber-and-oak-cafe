import { useEffect, useState } from 'react'

function BackToTop() {
    const [visible, setVisible] = useState(false)

    // Show the button once the page has been scrolled down a bit.
    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 480)
        onScroll() // right value immediately, in case the page loads already scrolled
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const scrollToTop = () => {
        const reducedMotion =
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
    }

    return (
        <button
            className={visible ? 'back-to-top is-visible' : 'back-to-top'}
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
        >
            <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
        </button>
    )
}

export default BackToTop