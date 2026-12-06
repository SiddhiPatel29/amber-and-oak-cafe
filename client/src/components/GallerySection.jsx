import { useState } from 'react'
import Lightbox from './Lightbox.jsx'
import Reveal from './Reveal.jsx'

const images = [
    { id: 'coffee', src: 'assets/coffees.jpg', alt: 'Variety of coffees', label: 'Coffee' },
    { id: 'barista', src: 'assets/barista.avif', alt: 'Barista pouring latte art', label: 'Barista' },
    { id: 'outdoor', src: 'assets/cafe-outdoor.jpg', alt: 'Outdoor Seating', label: 'Outdoor Seating', tall: true },
    { id: 'desserts', src: 'assets/desserts.jpeg', alt: 'slices of pastries', label: 'Desserts' },
    { id: 'brewing', src: 'assets/coffee-drinks.webp', alt: 'Brewing Cold Coffees', label: 'Brewing Process' },
    { id: 'breakfast', src: 'assets/pancakes.jpg', alt: 'Pancakes with fruits topping on a plate', label: 'Breakfast', tall: true },
]

function GallerySection() {
    // Which image is open in the lightbox? null means none (closed).
    const [activeIndex, setActiveIndex] = useState(null)

    const close = () => setActiveIndex(null)
    // (index + length) % length wraps around: before the first is the last.
    const show = (index) => setActiveIndex((index + images.length) % images.length)

    return (
        <section className="gallery" id="gallery">
            <div className="container">
                <Reveal as="p" className="eyebrow eyebrow-center">
                    Take A Look Inside
                </Reveal>
                <Reveal as="h2" className="section-title">
                    Masonry Gallery
                </Reveal>

                <div className="gallery-grid">
                    {images.map((image, index) => (
                        <Reveal
                            as="button"
                            key={image.id}
                            variant="stagger"
                            delay={index * 90}
                            type="button"
                            className={image.tall ? 'gallery-item gallery-item-tall' : 'gallery-item'}
                            aria-label={`View larger image: ${image.label}`}
                            onClick={() => setActiveIndex(index)}
                        >
                            <img src={image.src} alt={image.alt} loading="lazy" />
                            <span className="gallery-item-label">{image.label}</span>
                        </Reveal>
                    ))}
                </div>
            </div>

            {activeIndex !== null && (
                <Lightbox
                    image={images[activeIndex]}
                    onClose={close}
                    onPrev={() => show(activeIndex - 1)}
                    onNext={() => show(activeIndex + 1)}
                />
            )}
        </section>
    )
}

export default GallerySection