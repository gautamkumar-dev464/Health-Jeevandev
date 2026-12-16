
import React from "react";
import { Link } from "react-router-dom";
import { HeartPulse, Menu, Phone } from "lucide-react";

function Navbar() {

  return (
    <nav className="navbar">

      <div className="nav-container">

        {/* Website Logo */}
        <Link to="/" className="logo">
          <HeartPulse size={32} />
          <span>JeevanDev</span>
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Contact Button */}
        <Link to="/contact" className="nav-button">
          <Phone size={17} />
          Contact Us
        </Link>

        {/* Mobile Menu Icon */}
        <button className="mobile-menu">
          <Menu size={26} />
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
