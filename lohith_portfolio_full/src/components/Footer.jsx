import React from "react";
import { Cpu, Linkedin, Github, Mail, ArrowUp } from "lucide-react";
import { PROFILE, NAV_LINKS } from "../data/portfolio";

export const Footer = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  return (
    <footer data-testid="footer" className="relative border-t border-white/5 bg-ink-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-neon-cyan to-neon-deep">
              <Cpu className="h-5 w-5 text-black" />
            </span>
            <span className="font-heading text-lg font-bold text-white">
              Lohith<span className="text-neon-cyan">.AI</span>
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-slate-400 hover:text-neon-cyan transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-neon-cyan transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-neon-cyan transition-colors">
              <Github className="h-5 w-5" />
            </a>
            <a href={`mailto:${PROFILE.email}`} className="text-slate-400 hover:text-neon-cyan transition-colors">
              <Mail className="h-5 w-5" />
            </a>
            <button
              onClick={scrollTop}
              data-testid="footer-scroll-top"
              aria-label="Back to top"
              className="ml-2 flex h-9 w-9 items-center justify-center rounded-full glass border border-white/10 text-neon-cyan hover:border-neon-cyan/50 transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-slate-600 font-mono-ai">
            © {new Date().getFullYear()} {PROFILE.name}. Engineered with AI in mind.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
