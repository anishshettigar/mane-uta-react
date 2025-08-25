import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <motion.div
      style={{ padding: "40px", textAlign: "center" }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.h2
        style={{ fontSize: "28px", color: "#8B0000", marginBottom: "15px" }}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        About Us
      </motion.h2>

      <motion.p
        style={{ fontSize: "18px", lineHeight: "1.6", color: "#333" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        “Hotel Mane Uta, started in June 2024 by Ms. Vanitha, offers homely
        afternoon meals with a special touch of Amma’s hands. Our specialty lies
        in serving both Veg and Non-Veg dishes, prepared without artificial
        colors – simple, pure, and full of homemade taste.”
      </motion.p>
    </motion.div>
  );
}

export default About;
