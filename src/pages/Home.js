import React from "react";
import { motion } from "framer-motion";

function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{ padding: "40px", textAlign: "center" }}
    >
      <h2>Welcome to Hotel Mane Uta</h2>
      <p>Delicious homemade afternoon meals – Veg & Non-Veg, Amma’s touch ❤️</p>
    </motion.div>
  );
}

export default Home;
