import NewsletterForm from './NewsletterForm.jsx'

const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'about', label: 'About' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
]

const hours = [
    'Mon - Fri: 7:00 AM - 9:00 PM',
    'Saturday: 8:00 AM - 10:00 PM',
    'Sunday: 8:00 AM - 6:00 PM',
]

// href="#" are placeholders: put your real page addresses here.
const socials = [
    { id: 'facebook', icon: 'fa-facebook-f', label: 'View our Facebook page' },
    { id: 'instagram', icon: 'fa-instagram', label: 'View our Instagram page' },
    { id: 'twitter', icon: 'fa-twitter', label: 'View our Twitter page' },
    { id: 'pinterest', icon: 'fa-pinterest-p', label: 'View our Pinterest page' },
]

const payments = ['fa-cc-visa', 'fa-cc-mastercard', 'fa-cc-paypal', 'fa-cc-apple-pay']

const year = new Date().getFullYear() // worked out once, when the page loads

function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <a href="#home" className="brand logo-footer">
                        <span className="logo">
                            <i className="fa-solid fa-mug-saucer" aria-hidden="true"></i>
                        </span>
                        <span className="brand-name">
                            Amber<em>&amp;</em>Oak
                        </span>
                    </a>
                    <p>
                        A warm neighbourhood café serving handmade coffee and fresh bakes since 2010.
                    </p>
                    <div className="social-icons">
                        {socials.map((social) => (
                            <a key={social.id} href="#" aria-label={social.label}>
                                <i className={`fa-brands ${social.icon}`} aria-hidden="true"></i>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="footer-col">
                    <h3>Quick Links</h3>
                    <ul className="footer-links">
                        {quickLinks.map((link) => (
                            <li key={link.id}>
                                <a href={`#${link.id}`}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-col">
                    <h3>Opening Hours</h3>
                    <ul>
                        {hours.map((line) => (
                            <li key={line}>{line}</li>
                        ))}
                    </ul>
                </div>

                <div className="footer-col footer-col-newsletter">
                    <h3>Newsletter</h3>
                    <p>Get new menu drops and events in your inbox.</p>
                    <NewsletterForm />

                    <div className="payment-icons" role="img" aria-label="Accepted payment methods">
                        {payments.map((icon) => (
                            <i key={icon} className={`fa-brands ${icon}`} aria-hidden="true"></i>
                        ))}
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    &copy; <span>{year}</span> Amber &amp; Oak. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer