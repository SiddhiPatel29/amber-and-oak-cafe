import Reveal from './Reveal.jsx'

const features = [
    {
        id: 'beans', icon: 'fa-seedling', title: 'Fresh Beans',
        text: 'Roasted in small batches, every week, for peak flavour.'
    },
    {
        id: 'handmade', icon: 'fa-hand-holding-heart', title: 'Handmade Coffee',
        text: 'Every cup is pulled and poured by hand, never automated.'
    },
    {
        id: 'organic', icon: 'fa-leaf', title: 'Organic Ingredients',
        text: 'Sourced from certified farms who share our standards.'
    },
    {
        id: 'cozy', icon: 'fa-couch', title: 'Cozy Atmosphere',
        text: 'A warm, inviting room built for lingering conversations.'
    },
]

function FeaturesSection() {
    return (
        <section className="features" id="features">
            <div className="container">
                <Reveal as="h2" className="section-title">
                    Why Choose Us
                </Reveal>
                <Reveal as="p" className="section-desc">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum,
                    ex.
                </Reveal>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <Reveal
                            key={feature.id}
                            variant="stagger"
                            delay={index * 90}
                            className="feature-card"
                        >
                            <span className="feature-icon">
                                <i className={`fa-solid ${feature.icon}`} aria-hidden="true"></i>
                            </span>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.text}</p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FeaturesSection