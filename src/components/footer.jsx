
import React from "react";
import { HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>
            <HeartPulse size={25} />
            JeevanDev
          </h2>

          <p>
            Your Health, Our Priority.
            We are committed to providing
            quality healthcare services.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: info@jeevandev.com</p>
          <p>Healthcare Support</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 JeevanDev. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;
