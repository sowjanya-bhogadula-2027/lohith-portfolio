import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import { EDUCATION } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export const Education = () => {
  return (
    <section
      id="education"
      data-testid="education-section"
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute top-10 right-0 h-72 w-72 rounded-full bg-neon-cyan/10 blur-[130px]" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Academics"
          title="Education"
          highlight="Timeline"
          description="Academic foundation bridging engineering, technology management, and applied AI."
        />

        <div className="relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-cyan via-neon-blue to-transparent sm:-translate-x-1/2" />
          <div className="flex flex-col gap-10">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className={`relative pl-12 sm:pl-0 sm:w-1/2 ${
                  i % 2 === 0 ? "sm:pr-12 sm:self-start sm:text-right" : "sm:pl-12 sm:self-end sm:ml-auto sm:-mt-40"
                }`}
                data-testid={`education-card-${i}`}
              >
                <span className="absolute left-[10px] sm:left-auto sm:right-[-7px] top-6 z-10 h-3.5 w-3.5 rounded-full bg-neon-cyan shadow-[0_0_12px_#00F0FF] sm:[&]:right-auto"
                  style={i % 2 === 0 ? { right: "-7px", left: "auto" } : { left: "-7px" }}
                />
                <div className="glass rounded-2xl p-6 hover:border-neon-cyan/40 transition-colors duration-300">
                  <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? "sm:justify-end" : ""}`}>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-neon-cyan to-neon-deep text-black">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-white">{edu.degree}</h3>
                  <p className="mt-1 text-neon-cyan text-sm font-medium">{edu.school}</p>
                  <div className={`mt-2 flex items-center gap-2 text-xs text-slate-500 font-mono-ai ${i % 2 === 0 ? "sm:justify-end" : ""}`}>
                    <Calendar className="h-3.5 w-3.5" /> {edu.period}
                  </div>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">{edu.detail}</p>
                  <div className={`mt-4 flex flex-wrap gap-2 ${i % 2 === 0 ? "sm:justify-end" : ""}`}>
                    {edu.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-blue-900/30 border border-blue-500/30 px-3 py-1 text-[11px] font-mono-ai text-cyan-300"
                      >
                        {t}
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

export default Education;

               
