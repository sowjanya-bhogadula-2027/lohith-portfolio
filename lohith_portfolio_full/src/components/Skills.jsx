import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Sparkles,
  Boxes,
  Bot,
  BrainCircuit,
  Cloud,
  GitBranch,
} from "lucide-react";
import { SKILLS } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const ICONS = { Code2, Sparkles, Boxes, Bot, BrainCircuit, Cloud, GitBranch };

const SkillBar = ({ name, level, delay }) => (
  <div data-testid={`skill-${name.replace(/\s+/g, "-").toLowerCase()}`}>
    <div className="flex items-center justify-between mb-1.5">
      <span className="text-sm text-slate-300">{name}</span>
      <span className="text-xs font-mono-ai text-neon-cyan">{level}%</span>
    </div>
    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
        className="h-full rounded-full bg-gradient-to-r from-neon-deep via-neon-blue to-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.5)]"
      />
    </div>
  </div>
);

export const Skills = () => {
  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-neon-blue/10 blur-[140px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills"
          highlight="Dashboard"
          description="A full-stack AI skillset spanning models, frameworks, cloud, and production MLOps."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((group, i) => {
            const Icon = ICONS[group.icon] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="glass rounded-2xl p-6 hover:border-neon-cyan/40 transition-colors duration-300 group"
                data-testid={`skill-group-${i}`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-neon-cyan to-neon-deep text-black group-hover:scale-110 transition-transform">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-base font-semibold text-white">
                    {group.category}
                  </h3>
                </div>
                <div className="space-y-4">
                  {group.items.map((item, idx) => (
                    <SkillBar key={item.name} {...item} delay={idx * 0.1} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
