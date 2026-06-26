import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Network,
  MessagesSquare,
  Sparkles,
  Bot,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { ABOUT_HIGHLIGHTS, JOURNEY } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const ICONS = { BrainCircuit, Network, MessagesSquare, Sparkles, Bot, Building2 };

export const About = () => {
  return (
    <section id="about" data-testid="about-section" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-1/3 -left-20 h-72 w-72 rounded-full bg-neon-deep/15 blur-[130px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Who I Am"
          title="About"
          highlight="Lohith"
          description="Building intelligent systems that combine machine learning, Generative AI, and cloud technologies."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Summary + highlights */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8"
          >
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Lohith is an AI & ML Engineer focused on building intelligent systems that combine
              machine learning, Generative AI, and cloud technologies. His expertise spans{" "}
              <span className="text-neon-cyan">Agentic AI architectures</span>, LLM applications,
              <span className="text-neon-cyan"> RAG pipelines</span>, NLP solutions, and
              MLOps-driven AI deployments.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {ABOUT_HIGHLIGHTS.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/5 px-4 py-3"
                  data-testid={`about-highlight-${i}`}
                >
                  <CheckCircle2 className="h-5 w-5 text-neon-cyan shrink-0" />
                  <span className="text-sm text-slate-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* AI Journey */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading text-xl font-semibold text-white mb-2">
              My AI Journey
            </h3>
            <p className="text-sm text-slate-500 mb-8 font-mono-ai">
              progression.map(growth =&gt; expertise)
            </p>

            <div className="relative pl-4">
              <div className="absolute left-[26px] top-2 bottom-2 w-px bg-gradient-to-b from-neon-cyan via-neon-blue to-transparent" />
              <div className="flex flex-col gap-4">
                {JOURNEY.map((step, i) => {
                  const Icon = ICONS[step.icon] || Sparkles;
                  return (
                    <motion.div
                      key={step.label}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: i * 0.1 }}
                      className="flex items-center gap-4 group"
                      data-testid={`journey-step-${i}`}
                    >
                      <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl glass border border-neon-cyan/30 text-neon-cyan group-hover:bg-neon-cyan group-hover:text-black transition-colors duration-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex-1 rounded-xl bg-white/[0.03] border border-white/5 px-4 py-3 group-hover:border-neon-cyan/40 transition-colors">
                        <span className="font-heading text-sm sm:text-base font-medium text-white">
                          {step.label}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
