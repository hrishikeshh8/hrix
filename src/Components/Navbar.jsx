import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-scroll";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => setMenuOpen((open) => !open);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        closeMenu();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  return (
    <div className="Navbar">
      <button
        className="menu-toggle"
        onClick={toggleMenu}
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      >
        {menuOpen ? '✕' : '☰'}
      </button>
      {menuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
      <ul ref={menuRef} className={menuOpen ? "open" : ""}>
        <li>
          <Link
            activeClass="active"
            to="Home"
            spy={true}
            smooth={true}
            duration={500}
            onClick={closeMenu}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            activeClass="active"
            to="About"
            spy={true}
            smooth={true}
            duration={500}
            onClick={closeMenu}
          >
            About
          </Link>
        </li>
        <li>
          <Link
            activeClass="active"
            to="Contact"
            spy={true}
            smooth={true}
            duration={500}
            onClick={closeMenu}
          >
            Contact
          </Link>
        </li>
        <li>
          <Link
            activeClass="active"
            to="Services"
            spy={true}
            smooth={true}
            duration={500}
            onClick={closeMenu}
          >
            Services
          </Link>
        </li>
         <li>
          <Link
            activeClass="active"
            to="Prompts"
            spy={true}
            smooth={true}
            duration={500}
            onClick={closeMenu}
          >
            Prompts
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
