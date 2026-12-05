import Reveal from './Reveal.jsx'
import StatsRow from './StatsRow.jsx'

const highlights = [
    'Since 2010',
    'Award Winning',
    'Family Owned',
    'Premium Coffee Beans',
]

function AboutSection() {
    return (
        <section className="about" id="about">
            <div className="container about-grid">
                <Reveal className="about-media">
                    <img
                        src="assets/cafe.webp" alt="Warmly lit interior sitting area of Amber and Oak Café" loading="lazy"
                    />
                </Reveal>

                <Reveal className="about-content" delay={150}>
                    <p className="eyebrow">About Us</p>
                    <h2 className="section-title section-title-left">
                        A Neighbourhood Café With A Family Story
                    </h2>
                    <p>
                        What started as a single espresso cart has grown into a home for the neighbourhood - but the recipe hasn&apos;t changed: honest ingredients, patient roasting, and a seat for everyone.
                    </p>
                    <ul className="about-list">
                        {highlights.map((text) => (
                            <li key={text}>
                                <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                                {text}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>

            <StatsRow />
        </section>
    )
}

export default AboutSection