// One labelled form control with its error message underneath.
// Everything (name, type, value, onChange, rows...) goes to the control.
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

export default Field