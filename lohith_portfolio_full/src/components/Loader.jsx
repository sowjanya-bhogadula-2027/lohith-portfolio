import React from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

export const Loader = () => (
  <div
    data-testid="loader"
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950"
  >
    <div className="relative h-24 w-24">
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-transparent border-t-neon-cyan border-r-neon-blue"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <motion.span
        className="absolute inset-3 rounded-full border-2 border-transparent border-b-neon-deep border-l-neon-cyan"
        animate={{ rotate: -360 }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <Cpu className="h-7 w-7 text-neon-cyan drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]" />
      </span>
    </div>
    <motion.p
      animate={{ opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="mt-6 font-mono-ai text-sm uppercase tracking-[0.3em] text-neon-cyan"
    >
      Initializing AI
    </motion.p>
  </div>
);

export default Loader;
