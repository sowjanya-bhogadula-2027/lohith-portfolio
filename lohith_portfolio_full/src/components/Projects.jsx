import React from "react";
import { motion } from "framer-motion";
import {
  Bot,
  MessagesSquare,
  ShieldCheck,
  LineChart,
  MessageSquareText,
  ArrowUpRight,
} from "lucide-react";
import { PROJECTS } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const ICONS = { Bot, MessagesSquare, ShieldCheck, LineChart, MessageSquareText };

export const Projects = () => {
  return (
    <section
      id="projects"
      data-testid="projects-section"
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute top-20 left-0 h-72 w-72 rounded-full bg-neon-cyan/10 blur-[140px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured"
          highlight="Projects"
          description="Production AI platforms delivering measurable accuracy, latency, and automation gains."
        />

        <div className="grid lg:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => {
            const Icon = ICONS[project.icon] || Bot;
            const featured = i === 0;
            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className={`group glass rounded-2xl p-7 hover:border-neon-cyan/50 transition-all duration-300 flex flex-col ${
                  featured ? "lg:col-span-2" : ""
                }`}
                data-testid={`project-card-${i}`}
              >
                <div className={`flex gap-6 ${featured ? "lg:flex-row flex-col" : "flex-col"} h-full`}>
                  {/* Visual */}
                  <div
                    className={`relative rounded-xl bg-gradient-to-br from-ink-900 to-ink-800 border border-white/5 flex items-center justify-center overflow-hidden ${
                      featured ? "lg:w-1/3 h-44 lg:h-auto" : "h-36"
                    }`}
                  >
                    <div className="absolute inset-0 grid-overlay opacity-60" />
                    <div className="absolute -inset-4 bg-neon-cyan/5 blur-2xl group-hover:bg-neon-cyan/15 transition-colors" />
                    <Icon className="h-16 w-16 text-neon-cyan relative z-10 drop-shadow-[0_0_12px_rgba(0,240,255,0.6)] group-hover:scale-110 transition-transform" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-lg sm:text-xl font-semibold text-white">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="h-5 w-5 text-slate-500 group-hover:text-neon-cyan group-hover:rotate-45 transition-all shrink-0" />
                    </div>
                    <span className="mt-1 text-xs font-mono-ai text-neon-blue">{project.role}</span>
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-white/[0.04] border border-white/10 px-2.5 py-1 text-[11px] font-mono-ai text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-5 flex flex-wrap gap-6">
                      {project.impact.map((m) => (
                        <div key={m.label}>
                          <div className="font-heading text-xl sm:text-2xl font-bold text-gradient">
                            {m.value}
                          </div>
                          <div className="text-xs text-slate-500">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
