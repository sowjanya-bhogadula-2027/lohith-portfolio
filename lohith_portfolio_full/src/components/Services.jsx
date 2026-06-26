import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Bot,
  Database,
  BrainCircuit,
  Cloud,
  Check,
} from "lucide-react";
import { SERVICES } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const ICONS = { Sparkles, Bot, Database, BrainCircuit, Cloud };

export const Services = () => {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative py-24 lg:py-32 overflow-hidden bg-ink-900/30"
    >
      <div className="absolute top-1/4 right-0 h-72 w-72 rounded-full bg-neon-deep/15 blur-[130px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="What I Do"
          title="Services &"
          highlight="Offerings"
          description="End-to-end AI engineering — from agent design to enterprise cloud deployment."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] || Sparkles;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="glass rounded-2xl p-7 hover:-translate-y-2 hover:border-neon-cyan/50 transition-all duration-300 group relative overflow-hidden"
                data-testid={`service-card-${i}`}
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-neon-cyan/5 blur-2xl group-hover:bg-neon-cyan/15 transition-colors" />
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-deep text-black mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-heading text-lg font-semibold text-white mb-4">
                  {service.title}
                </h3>
                <ul className="space-y-2.5">
                  {service.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-slate-400">
                      <Check className="h-4 w-4 text-neon-cyan shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
