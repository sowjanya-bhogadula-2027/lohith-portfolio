import React from "react";
import { motion } from "framer-motion";

export const SectionHeading = ({ eyebrow, title, highlight, description, align = "center" }) => {
  const alignment = align === "left" ? "text-left items-start" : "text-center items-center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col gap-4 mb-14 ${alignment} max-w-2xl ${align === "center" ? "mx-auto" : ""}`}
    >
      {eyebrow && (
        <span className="font-mono-ai text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan">
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-slate-400 leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
