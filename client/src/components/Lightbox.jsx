import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

// Full-screen image viewer. It only exists while open: the parent draws it
// when something is selected and stops drawing it to close it.
function Lightbox({ image, onClose, onPrev, onNext }) {
    const closeButtonRef = useRef(null)

    // When it appears: remember what had focus, move focus to the Close button
    // and stop the page behind from scrolling. The cleanup undoes all three.
    useEffect(() => {
        const previouslyFocused = document.activeElement
        closeButtonRef.current.focus()
        document.body.style.overflow = 'hidden'

        return () => {
            document.body.style.overflow = ''
            previouslyFocused?.focus()
        }
    }, [])

    // Keyboard: Escape closes, arrows move between images.
    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowRight') onNext()
            if (e.key === 'ArrowLeft') onPrev()
        }
        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
    }, [onClose, onPrev, onNext])

    // createPortal(what, where): draw it directly inside <body>.
    return createPortal(
        <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            onClick={(e) => {
                // only a click on the dark backdrop itself closes it, not on the image or buttons
                if (e.target === e.currentTarget) onClose()
            }}
        >
            <button
                className="lightbox-close"
                type="button"
                aria-label="Close image viewer"
                ref={closeButtonRef}
                onClick={onClose}
            >
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <button
                className="lightbox-nav lightbox-nav-prev"
                type="button"
                aria-label="Previous image"
                onClick={onPrev}
            >
                <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
            </button>
            <img src={image.src} alt={image.alt} />
            <button
                className="lightbox-nav lightbox-nav-next"
                type="button"
                aria-label="Next image"
                onClick={onNext}
            >
                <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
            </button>
        </div>,
        document.body,
    )
}

export default Lightbox