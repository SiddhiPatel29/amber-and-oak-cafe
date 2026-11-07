function NavLink({ href, label, isActive, onClick }) {
  return (
    <li>
      <a
        href={href}
        className={isActive ? 'nav-link is-active' : 'nav-link'}
        onClick={onClick}
      >
        {label}
      </a>
    </li>
  )
}

export default NavLink