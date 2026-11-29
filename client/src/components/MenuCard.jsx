// Draws ONE menu item. It receives the item as a prop and has no state of its own.
function MenuCard({ item }) {
    return (
        <article className="menu-card">
            <div className="menu-card-img">
                <img src={item.image} alt={item.name} loading="lazy" />
            </div>
            <div className="menu-card-body">
                <div className="menu-card-head">
                    <h3>{item.name}</h3>
                    <span className="price">${item.price.toFixed(2)}</span>
                </div>
                <p>{item.description}</p>
                <div className="menu-card-foot">
                    <span className="rating">
                        <i className="fa-solid fa-star" aria-hidden="true"></i> {item.rating}
                    </span>
                    <button
                        className="add-btn ripple"
                        type="button"
                        aria-label={`Add ${item.name} to order`}
                    >
                        <i className="fa-solid fa-plus" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        </article>
    )
}

export default MenuCard