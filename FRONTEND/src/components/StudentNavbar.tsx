import { Link, NavLink } from "react-router-dom";

function StudentNavbar() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="brand" to="/">
          <span className="brand-mark">
            <i data-lucide="megaphone"></i>
          </span>
          Aspira
        </Link>
        <nav className="nav" id="main-nav" aria-label="Navigasi utama">
          <NavLink to="/" aria-current="page">
            Beranda
          </NavLink>
          <NavLink to="#faq">FAQ</NavLink>
          <NavLink to="track">Lacak aspirasi</NavLink>
        </nav>
        <button
          className="icon-btn theme-btn"
          type="button"
          data-theme-toggle
          aria-label="Ganti tema terang/gelap"
        >
          <i data-lucide="moon" className="i-moon"></i>
          <i data-lucide="sun" className="i-sun"></i>
        </button>
        <button
          className="icon-btn menu-btn"
          type="button"
          data-menu-toggle
          aria-label="Buka menu"
          aria-controls="main-nav"
          aria-expanded="false"
        >
          <i data-lucide="menu"></i>
        </button>
      </div>
    </header>
  );
}

export default StudentNavbar;
