import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { postJSON } from '../api.js'

const FOCUSABLE = 'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
const getFocusable = (root) =>
    [...root.querySelectorAll(FOCUSABLE)].filter((el) => !el.disabled)

// Today as YYYY-MM-DD in the visitor's own time zone.
const today = () => new Date().toLocaleDateString('en-CA')

const emptyForm = { name: '', phone: '', date: '', time: '', guests: '' }

// Returns an object like { name: 'message', ... } with one entry per problem.
function validate(values) {
    const errors = {}
    if (values.name.trim().length < 2) errors.name = 'Please enter your full name.'
    if (!/^[\d\s+()-]{7,}$/.test(values.phone.trim()))
        errors.phone = 'Please enter a valid phone number.'
    if (!values.date) errors.date = 'Please choose a date.'
    else if (values.date < today()) errors.date = 'Please choose today or a later date.'
    if (!values.time) errors.time = 'Please choose a time.'
    if (!values.guests) errors.guests = 'Please select the number of guests.'
    return errors
}

// label + control + error message, repeated five times in the form.
function Field({ id, label, error, as: Control = 'input', children, ...controlProps }) {
    return (
        <div className={error ? 'form-field has-error' : 'form-field'}>
            <label htmlFor={id}>{label}</label>
            <Control
                id={id}
                required
                aria-required="true"
                aria-invalid={Boolean(error)}
                aria-describedby={`${id}-error`}
                {...controlProps}
            >
                {children}
            </Control>
            <span className="form-error" id={`${id}-error`} role="alert">
                {error}
            </span>
        </div>
    )
}

function ReservationModal({ onClose }) {
    const panelRef = useRef(null)
    const [values, setValues] = useState(emptyForm)
    const [errors, setErrors] = useState({})
    const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success'
    const [serverError, setServerError] = useState('')

    // One handler for every input: the input's name attribute says which value to change.
    // Read name and value RIGHT AWAY; reading e.target later can see the old text.
    const handleChange = (e) => {
        const { name, value } = e.target
        setValues((current) => ({ ...current, [name]: value }))
    }

    // On open: remember the focused element, focus the first control, lock scrolling.
    // Cleanup (on close): put everything back.
    useEffect(() => {
        const previouslyFocused = document.activeElement
        getFocusable(panelRef.current)[0]?.focus()
        document.body.style.overflow = 'hidden'

        return () => {
            document.body.style.overflow = ''
            previouslyFocused?.focus()
        }
    }, [])

    // Escape closes. Tab is kept inside the dialog (a "focus trap").
    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose()
                return
            }
            if (e.key !== 'Tab') return

            const focusable = getFocusable(panelRef.current)
            if (focusable.length === 0) return
            const first = focusable[0]
            const last = focusable[focusable.length - 1]

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault()
                last.focus()
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault()
                first.focus()
            }
        }
        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
    }, [onClose])

    // After a successful booking, close by itself after 1.8 seconds.
    useEffect(() => {
        if (status !== 'success') return
        const timer = setTimeout(onClose, 1800)
        return () => clearTimeout(timer)
    }, [status, onClose])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (status === 'sending') return // ignore a second click while waiting
        setServerError('')

        const found = validate(values)
        setErrors(found)
        if (Object.keys(found).length > 0) return

        setStatus('sending')
        try {
            await postJSON('/api/reservations', {
                name: values.name.trim(),
                phone: values.phone.trim(),
                date: values.date,
                time: values.time,
                guests: values.guests,
            })
            setStatus('success')
        } catch (error) {
            setStatus('idle')
            setServerError(
                error.name === 'TypeError'
                    ? "Couldn't reach the server. Please try again in a moment."
                    : `Couldn't save your reservation: ${error.message}`,
            )
        }
    }

    return createPortal(
        <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-modal-title"
        >
            <div className="modal-overlay" onClick={onClose}></div>
            <div className="modal-panel" ref={panelRef}>
                <button
                    className="modal-close"
                    type="button"
                    aria-label="Close reservation form"
                    onClick={onClose}
                >
                    <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
                <h2 id="reservation-modal-title">Reserve Your Table</h2>
                <p>We&apos;ll hold your table for fifteen minutes past your reservation time.</p>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-row">
                        <Field id="rf-name" label="Full Name" name="name" type="text"
                            value={values.name} onChange={handleChange} error={errors.name} />
                        <Field id="rf-phone" label="Phone" name="phone" type="tel"
                            value={values.phone} onChange={handleChange} error={errors.phone} />
                    </div>
                    <div className="form-row">
                        <Field id="rf-date" label="Date" name="date" type="date" min={today()}
                            value={values.date} onChange={handleChange} error={errors.date} />
                        <Field id="rf-time" label="Time" name="time" type="time"
                            value={values.time} onChange={handleChange} error={errors.time} />
                    </div>
                    <Field id="rf-guests" label="Guests" name="guests" as="select"
                        value={values.guests} onChange={handleChange} error={errors.guests}>
                        <option value="">Select number of guests</option>
                        <option>1 Guest</option>
                        <option>2 Guests</option>
                        <option>3 Guests</option>
                        <option>4 Guests</option>
                        <option>5+ Guests</option>
                    </Field>

                    <button type="submit" className="btn btn-dark ripple" disabled={status === 'sending'}>
                        {status === 'sending' ? 'Sending...' : 'Confirm Reservation'}
                    </button>

                    {status === 'success' && (
                        <p className="form-success" role="status">
                            Reservation confirmed — see you soon!
                        </p>
                    )}
                    {serverError && (
                        <p className="form-error" role="alert">
                            {serverError}
                        </p>
                    )}
                </form>
            </div>
        </div>,
        document.body,
    )
}

export default ReservationModal