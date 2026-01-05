import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="brand-logo">
            <span className="grid">
              <span></span><span></span>
              <span></span><span></span>
            </span>
            <h2>Expevo</h2>
          </div>
        </div>

        <div className="footer-columns">
          <div>
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Pricing</a>
            <a href="#">Blog</a>
          </div>

          <div>
            <h4>Product</h4>
            <a href="#">Features</a>
            <a href="#">Changelog</a>
            <a href="#">Free Demo</a>
          </div>

          <div>
            <h4>Resources</h4>
            <a href="#">Case Study</a>
            <a href="#">Blog</a>
            <a href="#">Articles</a>
          </div>

          <div>
            <h4>Support</h4>
            <a href="#">Contact</a>
            <a href="#">Request Trial</a>
          </div>

          <div>
            <h4>Follow us</h4>
            <div className="socials">
              <FaFacebookF />
              <FaTwitter />
              <FaInstagram />
              <FaLinkedinIn />
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 EXPEVO. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
