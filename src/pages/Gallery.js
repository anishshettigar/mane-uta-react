import React from "react";
import { motion } from "framer-motion";

function Gallery() {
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
        Inside Hotel Mane Uta
      </motion.h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {[
          { src: "/images/hh.jpg", alt: "Hotel View 1" },
          { src: "/images/ana.jpg", alt: "Hotel View 2" },
          { src: "/images/k.jpg", alt: "Hotel View 3" },
        ].map((img, index) => (
          <motion.div
            key={index}
            style={{
              position: "relative",
              width: "100%",
              paddingTop: "56.25%", // 16:9 ratio
              overflow: "hidden",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={img.src}
              alt={img.alt}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default Gallery;
