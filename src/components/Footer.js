import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} Hotel Mane Uta | Homemade Taste</p>
      <p>📍 KPT UADAYANAGARA, [MANGALORE], Karnataka | 📞 +91 8618225602</p>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#8B0000",
    color: "white",
    textAlign: "center",
    padding: "20px",
    marginTop: "50px"
  }
};

export default Footer;
