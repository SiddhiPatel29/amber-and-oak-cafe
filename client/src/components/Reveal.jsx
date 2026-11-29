import { useReveal } from '../hooks/useReveal.js'

function Reveal({
    as: Tag = 'div',
    variant = 'fade',
    delay = 0,
    className = '',
    children,
    ...rest
}) {
    const [ref, isVisible] = useReveal({
        threshold: variant === 'stagger' ? 0.1 : 0.15,
        delay,
    })

    const classes = [
        className,
        variant === 'stagger' && 'reveal-stagger',
        isVisible && 'is-visible',
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <Tag
            ref={ref}
            className={classes}
            data-reveal={variant === 'fade' ? '' : undefined}
            {...rest}
        >
            {children}
        </Tag>
    )
}

export default Reveal