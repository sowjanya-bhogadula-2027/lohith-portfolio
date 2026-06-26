import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";
import { EXPERIENCE } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export const Experience = () => {
  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="relative py-24 lg:py-32 overflow-hidden bg-ink-900/30"
    >
      <div className="absolute inset-0 grid-overlay opacity-40" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Career"
          title="Professional"
          highlight="Experience"
          description="Delivering production-grade AI systems across banking, research, and industrial automation."
        />

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-neon-cyan via-neon-blue to-transparent" />
          <div className="flex flex-col gap-10">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="relative"
                data-testid={`experience-card-${i}`}
              >
                <span className="absolute left-[-30px] sm:left-[-34px] top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-ink-950 border-2 border-neon-cyan shadow-[0_0_12px_rgba(0,240,255,0.5)]">
                  <Briefcase className="h-3.5 w-3.5 text-neon-cyan" />
                </span>

                <div className="glass rounded-2xl p-6 sm:p-7 hover:border-neon-cyan/40 transition-colors duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-lg sm:text-xl font-semibold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-neon-cyan text-sm font-medium mt-0.5">{exp.company}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 self-start rounded-full bg-blue-900/30 border border-blue-500/30 px-3 py-1 text-xs font-mono-ai text-cyan-300 whitespace-nowrap">
                      <Calendar className="h-3.5 w-3.5" /> {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {exp.points.map((p, idx) => (
                      <li key={idx} className="flex gap-2.5 text-sm text-slate-400 leading-relaxed">
                        <ChevronRight className="h-4 w-4 text-neon-blue shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-white/[0.04] border border-white/10 px-2.5 py-1 text-[11px] font-mono-ai text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
