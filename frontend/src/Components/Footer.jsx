import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="bg-dark text-light py-4"
      style={{
     position:"relative",
        bottom: 0,
        width: "100%",

      }}
    >
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        {/* Company Description */}
        <div>
          <h5 className="text-primary mb-1">DR. FAZAL HERBIOTICS</h5>
          <p className="mb-0 small">
            Bringing you the best products for your well-being. Designed with care, delivered with love.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="d-flex gap-3">
          <Link to="/" className="text-light text-decoration-none small">
            Home
          </Link>
          <Link to="/shop" className="text-light text-decoration-none small">
            Shop
          </Link>
          <Link to="/about" className="text-light text-decoration-none small">
            About
          </Link>
          <Link to="/signup" className="text-light text-decoration-none small">
            Signup
          </Link>
          <Link to="/Login" className="text-light text-decoration-none small">
            Login
          </Link>
        </div>

        {/* Social Media */}
        <div className="d-flex gap-3">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light"
          >
            <FaFacebookF size={20} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light"
          >
            <FaInstagram size={20} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light"
          >
            <FaTwitter size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light"
          >
            <FaLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
