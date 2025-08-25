import React from "react";
import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";

function Contact() {
  return (
    <motion.div
      style={{ padding: "40px", textAlign: "center" }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.h2
        style={{ fontSize: "28px", color: "#8B0000", marginBottom: "20px" }}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        Contact Us
      </motion.h2>

      <motion.p
        style={{ fontSize: "18px", lineHeight: "1.6", color: "#333" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        📍 Address: KPT UDATANAGARA, [MANGALORE], Karnataka
      </motion.p>

      <motion.p
        style={{ fontSize: "18px", lineHeight: "1.6", color: "#333" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        📞 Phone: +91 8618225602
      </motion.p>

      <motion.p
        style={{ fontSize: "18px", lineHeight: "1.6", color: "#333" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        ⏰ Timings: 12:00 PM – 4:00 PM
      </motion.p>

      {/* Instagram Link */}
      <motion.div
        style={{ marginTop: "20px" }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        whileHover={{ scale: 1.1 }}
      >
        <a
          href="https://www.instagram.com/_mane_uta"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
            color: "#E1306C",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          <FaInstagram size={24} /> Follow us on Instagram
        </a>
      </motion.div>
    </motion.div>
  );
}

export default Contact;
