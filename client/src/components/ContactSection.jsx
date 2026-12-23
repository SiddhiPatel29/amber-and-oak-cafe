import { useEffect, useState } from 'react'
import { postJSON } from '../api.js'
import { siteInfo } from '../siteInfo.js'
import Field from './Field.jsx'
import Reveal from './Reveal.jsx'

const emptyForm = { name: '', email: '', message: '' }

// Returns an object like { email: 'message' } with one entry per problem.
function validate(values) {
    const errors = {}
    if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
        errors.email = 'Please enter a valid email address.'
    if (values.message.trim().length < 10)
        errors.message = 'Message should be at least 10 characters.'
    return errors
}

function ContactSection() {
    const [values, setValues] = useState(emptyForm)
    const [errors, setErrors] = useState({})
    const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success'
    const [serverError, setServerError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setValues((current) => ({ ...current, [name]: value }))
    }

    // The "message sent" note disappears again after 3.5 seconds.
    useEffect(() => {
        if (status !== 'success') return
        const timer = setTimeout(() => setStatus('idle'), 3500)
        return () => clearTimeout(timer)
    }, [status])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (status === 'sending') return // ignore a second click while waiting
        setServerError('')

        const found = validate(values)
        setErrors(found)
        if (Object.keys(found).length > 0) return

        setStatus('sending')
        try {
            await postJSON('/api/contact', {
                name: values.name.trim(),
                email: values.email.trim(),
                message: values.message.trim(),
            })
            setValues(emptyForm) // clear the form
            setStatus('success')
        } catch (error) {
            setStatus('idle') // keep what they typed so they can just retry
            setServerError(
                error.name === 'TypeError'
                    ? "Couldn't reach the server. Please try again in a moment."
                    : `Couldn't send your message: ${error.message}`,
            )
        }
    }

    return (
        <section className="contact" id="contact">
            <div className="container contact-grid">
                <Reveal className="contact-map">
                    <iframe
                        title="Map showing Amber and Oak Café location"
                        src="https://www.openstreetmap.org/export/embed.html?bbox=-0.13%2C51.50%2C-0.10%2C51.52&layer=mapnik"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </Reveal>

                <Reveal className="contact-info" delay={100}>
                    <p className="eyebrow">Get In Touch</p>
                    <h2 className="section-title section-title-left">Contact Section</h2>

                    <ul className="contact-details">
                        <li>
                            <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                            <span>{siteInfo.address}</span>
                        </li>
                        <li>
                            <i className="fa-solid fa-phone" aria-hidden="true"></i>
                            <span>{siteInfo.phone}</span>
                        </li>
                        <li>
                            <i className="fa-solid fa-envelope" aria-hidden="true"></i>{' '}
                            <span>{siteInfo.email}</span>
                        </li>
                        <li>
                            <i className="fa-solid fa-clock" aria-hidden="true"></i>
                            <span>
                                {siteInfo.hours.map((row, index) => (
                                    <span key={row.days}>
                                        {index > 0 && <br />}
                                        {row.days}: {row.time}
                                    </span>
                                ))}
                            </span>
                        </li>
                    </ul>

                    <form className="contact-form" onSubmit={handleSubmit} noValidate>
                        <div className="form-row">
                            <Field id="cf-name" label="Name" name="name" type="text"
                                autoComplete="name" value={values.name}
                                onChange={handleChange} error={errors.name} />
                            <Field id="cf-email" label="Email" name="email" type="email"
                                autoComplete="email" value={values.email}
                                onChange={handleChange} error={errors.email} />
                        </div>
                        <Field id="cf-message" label="Message" name="message" as="textarea"
                            rows={4} value={values.message}
                            onChange={handleChange} error={errors.message} />

                        <button
                            type="submit"
                            className="btn btn-dark ripple"
                            disabled={status === 'sending'}
                        >
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </button>

                        {status === 'success' && (
                            <p className="form-success" role="status">
                                Thanks - your message has been sent!
                            </p>
                        )}
                        {serverError && (
                            <p className="form-error" role="alert">
                                {serverError}
                            </p>
                        )}
                    </form>
                </Reveal>
            </div>
        </section>
    )
}

export default ContactSection