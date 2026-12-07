import { useEffect, useRef } from 'react'
import Bean from './Bean.jsx'

const beans = [
    { id: 1, rotate: -24 },
    { id: 2, rotate: 22 },
    { id: 3, rotate: -35 },
    { id: 4, rotate: 12 },
    { id: 5, rotate: -10 },
]

function Hero({onReserve}) {
    const parallaxRef = useRef(null)

    useEffect(() => {
        const el = parallaxRef.current
        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches
        if (!el || prefersReducedMotion) return

        let ticking = false
        const update = () => {
            const offset = el.getBoundingClientRect().top * 0.06
            el.style.setProperty('--parallax-y', `${offset}px`)
            ticking = false
        }
        const onScroll = () => {
            if (!ticking) {
                requestAnimationFrame(update)
                ticking = true
            }
        }

        update()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <section className="hero" id="home">
            <div className="hero-beans" aria-hidden="true">
                {beans.map((bean) => (
                    <Bean
                        key={bean.id}
                        className={`bean bean-${bean.id}`}
                        rotate={bean.rotate}
                    />
                ))}
                <span className="bean-dot bean-dot-1"></span>
                <span className="bean-dot bean-dot-2"></span>
            </div>

            <div className="hero-inner">
                <h1 className="hero-title">
                    Crafted With Passion.
                    <br />
                    Brewed To Perfection.
                </h1>
                <p className="hero-text">
                    Step into Amber &amp; Oak, where every cup is pulled from freshly roasted, single-origin beans and every pastry is baked before sunrise. A warm corner of the city, made for slow mornings and long conversations.
                </p>
                <div className="hero-buttons">
                    <a href="#menu" className="btn btn-dark ripple">
                        View Menu
                    </a>
                    <button 
                        className="btn btn-outline ripple" 
                        type="button" 
                        onClick={onReserve}>
                        Reserve Table
                    </button>
                </div>
            </div>

            <div className="hero-visuals">
                <div className="hero-parallax" ref={parallaxRef}>
                    <img
                        src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=1200&auto=format&fit=crop"
                        alt="Baristas preparing drinks behind the counter at Amber and Oak Café"
                        className="hero-img"
                        loading="eager"
                    />
                </div>
                <figure className="hero-floating-card" aria-label="Customer rating summary">
                    <img
                        src="https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=300&auto=format&fit=crop"
                        alt=""
                        loading="lazy"
                    />
                    <figcaption>
                        <div className="stars" aria-hidden="true">
                            ★★★★★
                        </div>
                        <strong>4.9</strong>
                        <span>Trusted by 25,000+ Coffee Lovers</span>
                    </figcaption>
                </figure>
            </div>

            <a href="#menu" className="scroll-cue" aria-label="Scroll to featured menu">
                <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </a>
        </section>
    )
}

export default Hero