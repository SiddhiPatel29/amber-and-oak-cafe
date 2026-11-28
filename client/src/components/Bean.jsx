function Bean({ className, rotate }) {
    return (
        <svg className={className} viewBox="0 0 100 60">
            <g transform={`rotate(${rotate} 50 30)`}>
                <ellipse cx="50" cy="30" rx="40" ry="27" fill="currentColor" />
                <path
                    d="M50 6 C 41 17, 41 43, 50 54"
                    stroke="var(--color-bg)"
                    strokeWidth="5"
                    fill="none"
                    strokeLinecap="round"
                />
            </g>
        </svg>
    )
}

export default Bean