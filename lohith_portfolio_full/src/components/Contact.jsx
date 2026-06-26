import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Download,
} from "lucide-react";
import { PROFILE } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import ParticleField from "./ParticleField";

const CONTACTS = [
  { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: Phone, label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: PROFILE.location, href: null },
];

export const Contact = () => {
  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 lg:py-32 overflow-hidden bg-radial-hero"
    >
      <div
        className="absolute inset-0 opacity-[0.08] bg-cover bg-center"
        style={{ backgroundImage: `url(${PROFILE.neuralBg})` }}
        aria-hidden="true"
      />
      <ParticleField count={20} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build"
          highlight="Together"
          description="Open to AI/ML engineering roles, consulting, and collaboration on intelligent systems."
        />

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            {/* Contact info cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              {CONTACTS.map((c) => {
                const Inner = (
                  <div className="glass rounded-2xl p-5 flex flex-col items-center text-center gap-3 h-full hover:border-neon-cyan/40 transition-colors duration-300">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-neon-cyan to-neon-deep text-black shrink-0">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-mono-ai uppercase tracking-widest text-slate-500">
                        {c.label}
                      </div>
                      <div className="mt-1 text-sm text-white break-words">{c.value}</div>
                    </div>
                  </div>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} data-testid={`contact-${c.label.toLowerCase()}`}>
                    {Inner}
                  </a>
                ) : (
                  <div key={c.label} data-testid={`contact-${c.label.toLowerCase()}`}>
                    {Inner}
                  </div>
                );
              })}
            </div>

            {/* Connect + resume */}
            <div className="glass rounded-2xl p-7 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-center sm:text-left">
                <h3 className="font-heading text-lg font-semibold text-white mb-4">
                  Connect with me
                </h3>
                <div className="flex gap-3 justify-center sm:justify-start">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-linkedin"
                    className="flex h-12 w-12 items-center justify-center rounded-xl glass border border-white/10 text-slate-300 hover:text-neon-cyan hover:border-neon-cyan/50 transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-github"
                    className="flex h-12 w-12 items-center justify-center rounded-xl glass border border-white/10 text-slate-300 hover:text-neon-cyan hover:border-neon-cyan/50 transition-colors"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-testid="contact-email-icon"
                    className="flex h-12 w-12 items-center justify-center rounded-xl glass border border-white/10 text-slate-300 hover:text-neon-cyan hover:border-neon-cyan/50 transition-colors"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </div>

              <a
                href={PROFILE.resumeUrl}
                download
                data-testid="contact-resume-btn"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-neon-cyan to-neon-blue px-7 py-3.5 text-sm font-semibold text-black transition-transform duration-300 hover:scale-105 neon-glow shrink-0"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;