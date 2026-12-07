import Reveal from './Reveal.jsx'

// The dark banner. It doesn't know what "Book Now" does: App tells it via onBook.
function ReservationCta({ onBook }) {
    return (
        <section className="reservation-cta" id="reservation">
            <div className="reservation-cta-bg"></div>
            <Reveal className="container reservation-cta-inner">
                <h2>Reserve Your Perfect Coffee Experience</h2>
                <p>
                    Save your favourite table for the next date, catch-up, or quiet work
                    session.
                </p>
                <button className="btn btn-frosted ripple" type="button" onClick={onBook}>
                    Book Now
                </button>
            </Reveal>
        </section>
    )
}

export default ReservationCta