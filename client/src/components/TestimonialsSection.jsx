import { useEffect, useState } from 'react'

const testimonials = [
    {
        id: 'naomi',
        quote: 'Amber & Oak feels like a second living room. The cold brew is the best in the city and the staff remember my order.',
        name: 'Naomi Reeves',
        role: 'Regular Guest',
        photo: 'assets/woman2.jpg',
    },
    {
        id: 'adrian',
        quote: 'Every pastry tastes homemade because it is. This is the only place I trust with my Saturday mornings.',
        name: 'Adrian Noval',
        role: 'Food Blogger',
        photo: 'assets/man.jpg',
    },
    {
        id: 'priya',
        quote: 'Booked the corner table for a client meeting — quiet, warm, and the espresso closed the deal for me.',
        name: 'Priya Malhotra',
        role: 'Local Entrepreneur',
        photo: 'assets/woman1.jpg',
    },
]

const AUTOPLAY_MS = 6000

function TestimonialsSection() {
    const [current, setCurrent] = useState(0) // which slide is showing
    const [hovered, setHovered] = useState(false)
    const [focused, setFocused] = useState(false)
    const paused = hovered || focused // derived: no need to store it

    // (index + length) % length wraps around at both ends.
    const goTo = (index) =>
        setCurrent((index + testimonials.length) % testimonials.length)

    // Autoplay: one timer for the CURRENT slide. Changing slide (by timer, arrow or dot) re-runs this effect, which cancels the old timer and starts a fresh one, so a manual click always gets a full 6 seconds. Hovering or focusing the slider pauses it. There is only ever one timer.
    useEffect(() => {
        const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
        if (paused || reducedMotion) return

        const timer = setTimeout(
            () => setCurrent((index) => (index + 1) % testimonials.length),
            AUTOPLAY_MS,
        )
        return () => clearTimeout(timer)
    }, [current, paused])

    return (
        <section className="testimonials" id="testimonials">
            <div className="container">
                <p className="eyebrow eyebrow-center">Kind Words</p>
                <h2 className="section-title">Customer Testimonials</h2>

                <div
                    className="testimonials-slider"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    onFocus={() => setFocused(true)}
                    onBlur={(e) => {
                        // ignore focus moving between buttons INSIDE the slider
                        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
                    }}
                >
                    <div className="testimonials-track">
                        {testimonials.map((item, index) => (
                            <article
                                key={item.id}
                                className={
                                    index === current ? 'testimonials-card is-active' : 'testimonials-card'
                                }
                                aria-hidden={index !== current}
                            >
                                <div className="stars" role="img" aria-label="5 out of 5 stars">
                                    ★★★★★
                                </div>
                                <p>&quot;{item.quote}&quot;</p>
                                <div className="testimonials-author">
                                    <img src={item.photo} alt="" loading="lazy" />
                                    <div>
                                        <strong>{item.name}</strong>
                                        <span>{item.role}</span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="testimonials-controls">
                        <button
                            className="slider-btn"
                            type="button"
                            aria-label="Previous testimonial"
                            onClick={() => goTo(current - 1)}
                        >
                            <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                        </button>

                        <div className="slider-dots">
                            {testimonials.map((item, index) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={index === current ? 'is-active' : undefined}
                                    aria-label={`Show testimonial ${index + 1}`}
                                    aria-current={index === current}
                                    onClick={() => goTo(index)}
                                ></button>
                            ))}
                        </div>

                        <button
                            className="slider-btn"
                            type="button"
                            aria-label="Next testimonial"
                            onClick={() => goTo(current + 1)}
                        >
                            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TestimonialsSection