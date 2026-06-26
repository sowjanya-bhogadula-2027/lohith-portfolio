import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import { PROFILE, HERO_BADGES, STATS } from "../data/portfolio";
import ParticleField from "./ParticleField";

const scrollTo = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export const Hero = () => {
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center bg-radial-hero overflow-hidden pt-28 pb-16"
    >
      {/* Backgrounds */}
      <div
        className="absolute inset-0 opacity-[0.12] bg-cover bg-center"
        style={{ backgroundImage: `url(${PROFILE.neuralBg})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 grid-overlay" aria-hidden="true" />
      <ParticleField count={30} />
      <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-neon-deep/30 blur-[120px]" />
      <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-neon-cyan/10 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center w-full">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono-ai uppercase tracking-[0.2em] text-neon-cyan mb-6">
            <Sparkles className="h-3.5 w-3.5" /> Available for AI / ML roles
          </span>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
            Lohith Sai Vishnu
            <br />
            <span className="text-gradient neon-text">Bhogadula</span>
          </h1>

          <p className="mt-5 font-mono-ai text-sm sm:text-base text-neon-blue">
            {PROFILE.tagline}
          </p>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed mx-auto lg:mx-0">
            {PROFILE.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-4 justify-center lg:justify-start">
            <button
              onClick={() => scrollTo("#projects")}
              data-testid="hero-view-projects-btn"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-cyan to-neon-blue px-7 py-3 text-sm font-semibold text-black transition-transform duration-300 hover:scale-105 neon-glow"
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={PROFILE.resumeUrl}
              download
              data-testid="hero-resume-btn"
              className="inline-flex items-center gap-2 rounded-full glass border border-white/20 px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-neon-cyan hover:text-neon-cyan"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <button
              onClick={() => scrollTo("#contact")}
              data-testid="hero-contact-btn"
              className="inline-flex items-center gap-2 rounded-full glass border border-white/20 px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-neon-cyan hover:text-neon-cyan"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-5 max-w-xl mx-auto lg:mx-0">
            {STATS.map((s) => (
              <div key={s.label} className="text-center lg:text-left">
                <div className="font-heading text-2xl sm:text-3xl font-bold text-gradient">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right - profile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative flex justify-center"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            {/* rotating ring */}
            <div className="absolute inset-0 rounded-full border border-neon-cyan/30 animate-glow-spin">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-neon-cyan shadow-[0_0_12px_#00F0FF]" />
            </div>
            <div className="absolute inset-4 rounded-full border border-neon-blue/20 animate-glow-spin [animation-direction:reverse]" />

            {/* photo frame */}
            <div className="absolute inset-8 rounded-full p-1 bg-gradient-to-br from-neon-cyan via-neon-blue to-neon-deep neon-glow animate-pulse-slow">
              <img
                src={PROFILE.heroImage}
                alt={PROFILE.name}
                data-testid="hero-profile-image"
                className="h-full w-full rounded-full object-cover object-[50%_22%]"
              />
            </div>

            {/* floating badges */}
            {HERO_BADGES.slice(0, 6).map((badge, i) => {
              const angle = (i / 6) * Math.PI * 2;
              const radius = 168;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              return (
                <motion.span
                  key={badge}
                  className="absolute left-1/2 top-1/2 z-20 rounded-full glass px-3 py-1 text-[11px] font-mono-ai text-neon-cyan border border-neon-cyan/30 whitespace-nowrap"
                  style={{ x, y, translateX: "-50%", translateY: "-50%" }}
                  animate={{ y: [y, y - 10, y] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                  data-testid={`hero-badge-${badge.toLowerCase()}`}
                >
                  {badge}
                </motion.span>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Marquee badges */}
      <div className="absolute bottom-0 inset-x-0 border-t border-white/5 glass py-4 overflow-hidden">
        <div className="flex w-max animate-marquee gap-10">
          {[...HERO_BADGES, ...HERO_BADGES, ...HERO_BADGES].map((b, i) => (
            <span
              key={i}
              className="font-mono-ai text-sm text-slate-500 uppercase tracking-widest whitespace-nowrap"
            >
              {b} <span className="text-neon-cyan/50">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
