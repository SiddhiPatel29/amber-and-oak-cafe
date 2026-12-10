import { useEffect, useState } from 'react'
import { postJSON } from '../api.js'

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

function NewsletterForm() {
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('') // an error to show, or '' for none
    const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success'

    // The "Subscribed!" note disappears after 3.5 seconds.
    useEffect(() => {
        if (status !== 'success') return
        const timer = setTimeout(() => setStatus('idle'), 3500)
        return () => clearTimeout(timer)
    }, [status])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (status === 'sending') return // ignore a second click while waiting

        if (!isEmail(email)) {
            setMessage('Please enter a valid email address.')
            return
        }
        setMessage('')
        setStatus('sending')

        try {
            await postJSON('/api/newsletter', { email: email.trim() })
            setEmail('')
            setStatus('success')
        } catch (error) {
            setStatus('idle')
            // e.g. the server's "This email is already subscribed."
            setMessage(
                error.name === 'TypeError'
                    ? "Couldn't reach the server. Please try again in a moment."
                    : error.message,
            )
        }
    }

    return (
        <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="nl-email" className="visually-hidden">
                Email address
            </label>
            <input
                type="email"
                name="nl-email"
                id="nl-email"
                placeholder="Email address"
                required
                aria-required="true"
                aria-invalid={Boolean(message)}
                aria-describedby="nl-email-error"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <button
                type="submit"
                className="btn btn-dark ripple"
                aria-label="Subscribe to newsletter"
                disabled={status === 'sending'}
            >
                <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
            </button>
            <span className="form-error" id="nl-email-error" role="alert">
                {message}
            </span>
            {status === 'success' && (
                <p className="form-success" role="status">
                    Subscribed! Welcome to the family.
                </p>
            )}
        </form>
    )
}

export default NewsletterForm