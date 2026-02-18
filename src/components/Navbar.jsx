import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">ZoraGlobalAI</Link>
      </div>

      {/* HAMBURGER */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        {/* SERVICES WITH DROPDOWN */}
        <li
          className="dropdown"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <span className="services-link">
            Services ▾
          </span>

          <ul className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}>
            <li>
              <Link to="/services/it">IT</Link>
            </li>
            <li>
              <Link to="/services/non-it">Non-IT</Link>
            </li>
          </ul>
        </li>

        <li>
          <Link to="/product">Products</Link>
        </li>

        <li>
          <Link to="/book">Book Appointment</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
