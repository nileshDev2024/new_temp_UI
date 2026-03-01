import React, { useState } from "react";
import vughimage from "../assets/vughylogo.svg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg py-3 container">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Logo */}
        <div className="logo">
          <img src={vughimage} alt="Vughy Logo" style={{ width: "100px", height: "50px" }} />
        </div>

        {/* Hamburger Menu Button (Bootstrap style) */}
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="fs-2 text-dark">☰</span>
        </button>

        {/* Nav Links */}
        <div className={`collapse navbar-collapse justify-content-center ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-nav gap-lg-4 text-center mt-3 mt-lg-0 custom-nav-links">
            <li className="nav-item">API For Developers</li>
            <li className="nav-item">Products ▾</li>
            <li className="nav-item">Pricing</li>
            <li className="nav-item">FAQs</li>
            <li className="nav-item">Sign in</li>
            {/* Mobile Button */}
            <li className="nav-item d-lg-none mt-3">
              <button className="signup-btn w-100">Sign Up</button>
            </li>
          </ul>
        </div>

        {/* Desktop Button */}
        <button className="signup-btn d-none d-lg-block">
          Sign Up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;