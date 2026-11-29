import { useEffect, useState } from 'react'
import { API_BASE_URL } from '../config.js'
import MenuCard from './MenuCard.jsx'
import Reveal from './Reveal.jsx'

const filters = [
    { id: 'all', label: 'All' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'cold', label: 'Cold Drinks' },
    { id: 'desserts', label: 'Desserts' },
]

function MenuSection() {
    const [items, setItems] = useState([])
    const [status, setStatus] = useState('loading') // 'loading' | 'error' | 'ready'
    const [activeFilter, setActiveFilter] = useState('all')

    // Fetch the menu once, when the section first appears.
    useEffect(() => {
        const controller = new AbortController()

        async function loadMenu() {
            try {
                const response = await fetch(`${API_BASE_URL}/api/menu`, {
                    signal: controller.signal,
                })
                if (!response.ok) {
                    throw new Error(`Server responded with status ${response.status}`)
                }
                setItems(await response.json())
                setStatus('ready')
            } catch (error) {
                if (error.name === 'AbortError') return // we cancelled it on purpose
                console.error('Could not load the menu:', error)
                setStatus('error')
            }
        }

        loadMenu()
        return () => controller.abort() // cleanup: cancel the request if we leave early
    }, [])

    // Derived from state, so it's calculated on every render, not stored.
    const visibleItems =
        activeFilter === 'all'
            ? items
            : items.filter((item) => item.category === activeFilter)

    return (
        <section className="menu" id="menu">
            <div className="container">
                <Reveal as="p" className="eyebrow eyebrow-center">
                    Handpicked For You
                </Reveal>
                <Reveal as="h2" className="section-title">
                    Featured Menu
                </Reveal>
                <Reveal as="p" className="section-desc">
                    Roasted weekly, served fresh daily - a small selection of what&apos;s brewing right now.
                </Reveal>

                <Reveal className="menu-filters" role="group" aria-label="Menu categories">
                    {filters.map((filter) => (
                        <button
                            key={filter.id}
                            type="button"
                            className={
                                filter.id === activeFilter ? 'filter-btn is-active' : 'filter-btn'
                            }
                            aria-pressed={filter.id === activeFilter}
                            onClick={() => setActiveFilter(filter.id)}
                        >
                            {filter.label}
                        </button>
                    ))}
                </Reveal>

                <div className="menu-grid">
                    {status === 'loading' && <p className="menu-loading">Loading menu...</p>}

                    {status === 'error' && (
                        <p className="menu-empty">
                            Couldn&apos;t load the menu right now. Is the server running at{' '}
                            {API_BASE_URL}?
                        </p>
                    )}

                    {status === 'ready' &&
                        visibleItems.map((item) => <MenuCard key={item._id} item={item} />)}
                </div>

                {status === 'ready' && visibleItems.length === 0 && (
                    <p className="menu-empty">No items in this category yet - check back soon.</p>
                )}
            </div>
        </section>
    )
}

export default MenuSection