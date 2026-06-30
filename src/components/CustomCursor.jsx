import React, { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  
  const ringRef = useRef(null);
  const currentPosRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("nav-link") ||
        target.classList.contains("skills-category-btn") ||
        target.classList.contains("glass-card") ||
        target.classList.contains("contact-info-value");

      setIsHovered(!!isClickable);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleMouseOver);

    // Physics interpolation (LERP) loop for trailing outer ring
    let animId;
    const updatePhysics = () => {
      if (ringRef.current) {
        const dx = position.x - currentPosRef.current.x;
        const dy = position.y - currentPosRef.current.y;
        
        currentPosRef.current.x += dx * 0.16;
        currentPosRef.current.y += dy * 0.16;

        ringRef.current.style.transform = `translate3d(calc(${currentPosRef.current.x}px - 50%), calc(${currentPosRef.current.y}px - 50%), 0) scale(${isHovered ? 1.5 : 1})`;
      }
      animId = requestAnimationFrame(updatePhysics);
    };
    updatePhysics();

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animId);
    };
  }, [position.x, position.y, isHovered]);

  if (isHidden) return null;

  return (
    <>
      {/* Outer thin trailing ring */}
      <div
        ref={ringRef}
        className={`cursor-ring ${isHovered ? "cursor-hovering" : ""}`}
      />
      {/* Inner solid tracking dot */}
      <div
        className="cursor-dot"
        style={{
          transform: `translate3d(calc(${position.x}px - 50%), calc(${position.y}px - 50%), 0)`
        }}
      />
    </>
  );
}
