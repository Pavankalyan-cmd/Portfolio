import React, { useState, useEffect } from "react";
import ThreeCanvas from "../ThreeCanvas";

const words = [
  "Software Developer",
  "Full-Stack Developer",
  "FastAPI Specialist",
  "AI & LLM Integrator"
];

export default function Bodysection() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");

  // Smooth React Typewriter Effect
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 1500);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
      setText(words[index].substring(0, subIndex));
    }, reverse ? 35 : 75);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  return (
    <div className="container-fluid mt-4" id="home">
      <div className="body-section">
        <div className="body-section2">
          <h3>
            Hey <span className="waving-hand">👋</span>
          </h3>
          <h1 style={{ fontWeight: "800" }}>
            I'm Pavankalyan Vandanapu
          </h1>
          <div style={{ fontSize: "1.8rem", fontWeight: "700", display: "flex", gap: "0.5rem" }}>
            <span>I am a </span>
            <span className="typewriter">{text}</span>
          </div>
          <p>
            A passionate Software Developer with ~1 year of professional experience building full-stack, AI-powered web applications for the pharmaceutical and life-sciences compliance domain. I specialize in designing asynchronous REST APIs with FastAPI, building responsive user interfaces in React, and integrating Large Language Models (Azure OpenAI, Gemini) to extract structured, actionable insights.
          </p>
          <div className="d-flex mt-4 gap-3 flex-wrap">
            <a href="#contact" className="btn-modern-primary">
              Contact Me <i className="fa-solid fa-arrow-right"></i>
            </a>
            <a href="/Pavankalyan.pdf" download="PavankalyanVandanapu.pdf" className="btn-modern-secondary">
              <i className="fa-solid fa-download"></i> Download Resume
            </a>
          </div>
        </div>
        <div className="body-section1" style={{ position: "relative", width: "350px", height: "350px", borderRadius: "20px", border: "1px solid var(--border-glass-glow)", background: "rgba(10, 14, 25, 0.4)", backdropFilter: "blur(20px)", overflow: "hidden", boxShadow: "0 0 35px rgba(0, 242, 254, 0.15)" }}>
          <ThreeCanvas />
        </div>
      </div>
    </div>
  );
}
