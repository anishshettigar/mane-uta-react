import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaInfoCircle, FaImages, FaPhoneAlt } from "react-icons/fa";

function Navbar() {
  return (
    <nav style={styles.nav} className="navbar">
      {/* Hotel Name Only */}
      <div style={styles.logoSection} className="navbar-logo">
        <h1 style={styles.logoText}>Hotel Mane Uta</h1>
      </div>

      {/* Navigation Links */}
      <ul style={styles.links}>
        <li>
          <Link style={styles.link} to="/">
            <FaHome style={styles.icon} /> Home
          </Link>
        </li>
        <li>
          <Link style={styles.link} to="/about">
            <FaInfoCircle style={styles.icon} /> About
          </Link>
        </li>
        <li>
          <Link style={styles.link} to="/gallery">
            <FaImages style={styles.icon} /> Gallery
          </Link>
        </li>
        <li>
          <Link style={styles.link} to="/contact">
            <FaPhoneAlt style={styles.icon} /> Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: { 
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center", 
    padding: "15px 50px", 
    background: "#8B0000", 
    color: "#fff", 
    position: "sticky", 
    top: 0, 
    zIndex: 1000,
    animation: "fadeInDown 1s ease" // Navbar animation
  },
  logoSection: { display: "flex", alignItems: "center" },
  logoText: { margin: 0, fontSize: "32px", fontWeight: "bold", letterSpacing: "1px" },
  links: { listStyle: "none", display: "flex", gap: "25px", margin: 0, padding: 0 },
  link: { 
    textDecoration: "none", 
    color: "#fff", 
    fontWeight: "500", 
    display: "flex", 
    alignItems: "center", 
    gap: "8px",
    transition: "all 0.3s ease"
  },
  icon: { fontSize: "18px" }
};

export default Navbar;
