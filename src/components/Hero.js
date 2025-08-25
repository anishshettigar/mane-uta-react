import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";

function Hero() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header style={styles.hero}>
      <div style={styles.bg}></div>
      <div style={styles.overlay}>
        {/* Hotel Logo */}
        <img src="/images/logo0.png" alt="Hotel Mane Uta Logo" style={styles.logo} />

        {/* Animated Title */}
        <h1 style={styles.title}>
          <Typewriter
            words={[
              "Welcome to Hotel Mane Uta",
              "Homemade Afternoon Meals ❤️",
              "Pure Amma’s Taste 😋"
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </h1>

        {/* Subtitle */}
        <p style={styles.subtitle}>
          Delicious Veg & Non-Veg Meals, Every Afternoon
        </p>

        {/* Button */}
        <a
          href="#menu"
          style={{ ...styles.button, background: "#FFD700", color: "#000" }}
          onClick={(e) => {
            e.preventDefault();
            setShowMenu(!showMenu);
          }}
        >
          See Menu
        </a>

        {/* Menu Image */}
        {showMenu && (
          <div style={styles.menuSection}>
            <h2 style={{ marginBottom: "15px" }}>Our Menu</h2>
            <img
              src="/images/menu1.jpg" // place your menu image inside public/images
              alt="Hotel Mane Uta Menu"
              style={styles.menuImg}
            />
          </div>
        )}
      </div>
    </header>
  );
}

const styles = {
  hero: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    color: "white",
    overflow: "hidden",
    flexDirection: "column"
  },
  bg: {
    backgroundImage: "url('/images/ambi.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "blur(6px) brightness(0.7)",
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: -1
  },
  overlay: {
    background: "rgba(0,0,0,0.3)",
    padding: "40px",
    borderRadius: "12px",
    zIndex: 1,
    maxWidth: "800px"
  },
  logo: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    marginBottom: "20px",
    border: "3px solid #FFD700",
    background: "white"
  },
  title: {
    fontSize: "48px",
    margin: "0 0 20px",
    minHeight: "60px"
  },
  subtitle: { fontSize: "20px", marginBottom: "30px" },
  button: {
    padding: "12px 25px",
    textDecoration: "none",
    fontWeight: "bold",
    borderRadius: "8px",
    transition: "0.3s ease"
  },
  menuSection: {
    marginTop: "40px",
    background: "rgba(255,255,255,0.9)",
    borderRadius: "12px",
    padding: "20px",
    color: "#000"
  },
  menuImg: {
    width: "100%",
    maxWidth: "600px",
    borderRadius: "10px",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.3)"
  }
};

export default Hero;
