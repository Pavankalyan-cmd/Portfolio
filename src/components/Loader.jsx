import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loader({ onBootComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onBootComplete, 400); // smooth fade transition
          return 100;
        }
        // progressive increment
        return prev + 2.5;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onBootComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "#050505",
        zIndex: 10000,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", width: "240px" }}>
        {/* Minimal Monogram Logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            fontFamily: "var(--font-title)",
            fontSize: "1.2rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: "var(--clr-white)",
            textTransform: "uppercase"
          }}
        >
          PV // SYSTEM
        </motion.div>

        {/* Thin Elegant Progress Line */}
        <div
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <motion.div
            style={{
              height: "100%",
              width: `${progress}%`,
              backgroundColor: "var(--clr-white)",
              boxShadow: "0 0 8px rgba(255, 255, 255, 0.4)",
              transition: "width 0.1s linear"
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
export { Loader };
