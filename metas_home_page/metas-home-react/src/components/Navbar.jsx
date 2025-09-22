// Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ isLoggedIn, onShowProfile }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(prev => !prev);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <header className="nav" id="nav" ref={navRef}>
      <div className="brand">
        <div className="logoMark"><img src="/icon.png" alt="" /></div>
        <div>
          <h1 style={{ margin: 0, fontSize: "18px", fontWeight: 800 }}>Metas</h1>
          <div style={{ fontSize: "11px", opacity: 0.9 }}>Premium Rice Export</div>
        </div>
      </div>

      <div className="hamburger-icon" onClick={toggleMenu}>
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <nav className={`menu ${isMenuOpen ? "menu-open" : ""}`}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/contact">Contact</Link>

        {!isLoggedIn ? (
          <>
            <Link to="/signup">
              <button className="btn-signup">Sign Up</button>
            </Link>
            <Link to="/signin">
              <button className="btn-signin">Sign In</button>
            </Link>
          </>
        ) : (
          <button className="btn-profile" onClick={onShowProfile}>
            Profile
          </button>
        )}
      </nav>
    </header>
  );
}
