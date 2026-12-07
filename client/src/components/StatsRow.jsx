import { useCountUp } from '../hooks/useCountUp.js'
import Reveal from './Reveal.jsx'

const stats = [
    { id: 'years', target: 25, suffix: '+', label: 'Years' },
    { id: 'customers', target: 100, suffix: 'K+', label: 'Customers' },
    { id: 'types', target: 50, suffix: '+', label: 'Coffee Types' },
    { id: 'rating', target: 4.9, decimals: 1, label: 'Rating' },
]

// One card = one counter, so each owns its own hook call.
function StatCard({ target, suffix = '', decimals = 0, label, delay }) {
    const [ref, value] = useCountUp(target)

    return (
        <Reveal variant="stagger" className="stat-card" delay={delay}>
            <span className="stat-number" ref={ref}>
                {value.toFixed(decimals)}
                {suffix}
            </span>
            <span className="stat-label">{label}</span>
        </Reveal>
    )
}

function StatsRow() {
    return (
        <div className="stats container" id="stats">
            {stats.map((stat, index) => (
                <StatCard key={stat.id} {...stat} delay={index * 90} />
            ))}
        </div>
    )
}

export default StatsRows