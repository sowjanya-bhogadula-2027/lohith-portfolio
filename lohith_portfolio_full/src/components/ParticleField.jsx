import React, { useMemo } from "react";
import { motion } from "framer-motion";

// Lightweight CSS/framer floating AI particle field for section backgrounds.
export const ParticleField = ({ count = 26, className = "" }) => {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 3 + 1.5,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 5,
        cyan: Math.random() > 0.5,
      })),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: p.cyan ? "#00F0FF" : "#3B82F6",
            boxShadow: p.cyan
              ? "0 0 8px rgba(0,240,255,0.8)"
              : "0 0 8px rgba(59,130,246,0.8)",
          }}
          animate={{ y: [0, -28, 0], opacity: [0.15, 0.85, 0.15] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default ParticleField;
