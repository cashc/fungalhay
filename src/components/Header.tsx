import { useState } from "react";
import { Link, NavLink } from "react-router";
import { site } from "../lib/content";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky-top bg-body border-bottom">
      <nav className="navbar navbar-expand-lg container" aria-label="Main">
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center gap-2 h4 fw-bold mb-0"
          onClick={() => setOpen(false)}
        >
          <Logo />
          {site.title}
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="main-nav"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div id="main-nav" className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto gap-lg-2">
            {site.nav.map((item) => (
              <li key={item.path} className="nav-item">
                <NavLink to={item.path} end className="nav-link fw-semibold" onClick={() => setOpen(false)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
