
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "../style/Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-moon">☾</span>

          <div className="brand-text">
            <h2>THE POWER OF TAROT</h2>
            <p>Guidance Today, A Brighter Tomorrow</p>
          </div>
        </Link>

        {/* Desktop / Mobile Navigation */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>

          <a href="/#services" onClick={closeMenu}>Services</a>

          <Link to="/course" onClick={closeMenu}>Course</Link>

          {/* Mobile booking button */}
          <a
            href="/#booking"
            className="nav-book-btn mobile-book-btn"
            onClick={closeMenu}
          >
            Book Now
          </a>
        </nav>

        {/* Desktop booking button */}
        <a href="/#booking" className="nav-book-btn desktop-book-btn">
          Book Now
        </a>

        {/* Hamburger Button */}
        <button
          type="button"
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>
    </header>
  );
};

export default Navbar;
