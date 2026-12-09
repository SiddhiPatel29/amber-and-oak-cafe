import Reveal from './Reveal.jsx'

const posts = [
    'assets/coffee-brew.webp',
    'assets/brownie.avif',
    'assets/juice.jpg',
    'assets/icecream-cake.jpg',
    'assets/milkshake.jpg',
    'assets/coffee-beans.jpg',
    'assets/donuts.jpg',
    'assets/waffles.webp',
]

function InstagramSection() {
    return (
        <section className="instagram" id="instagram">
            <div className="container">
                <Reveal as="p" className="eyebrow eyebrow-center">
                    @amberandoak.cafe
                </Reveal>
                <Reveal as="h2" className="section-title">
                    Instagram Feed
                </Reveal>

                <div className="instagram-grid">
                    {posts.map((src, index) => (
                        <Reveal
                            as="a"
                            key={src}
                            variant="stagger"
                            delay={(index % 4) * 90}
                            href="#"
                            className="instagram-item"
                            aria-label="View post on Instagram"
                        >
                            <img src={src} alt="" loading="lazy" />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default InstagramSection