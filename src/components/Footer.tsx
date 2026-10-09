import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/personal';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-surface/30 border-t border-editorial-border py-16 px-6 sm:px-8 lg:px-12 text-editorial-muted">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Footer Tier: Brand & Back to Top */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-12 border-b border-editorial-border/60">
          <div>
            <span className="font-display text-2xl font-bold tracking-tight text-white block">
              UDITYA
              <span className="font-light text-editorial-muted ml-1.5">KUMAR</span>
            </span>
            <p className="text-xs sm:text-sm text-editorial-muted mt-1.5 font-sans max-w-md">
              Building digital experiences with code and creativity.
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-surface border border-editorial-border hover:border-white/30 text-xs font-mono uppercase tracking-wider text-white transition-all self-start sm:self-auto active:scale-95"
            aria-label="Back to top"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-accent transition-transform group-hover:-translate-y-1" />
          </button>
        </div>

        {/* Bottom Tier: Links & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-editorial-dim">
          <div className="flex flex-wrap items-center gap-6 text-editorial-muted">
            <a
              href={personalInfo.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="hover:text-accent transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <span>© {currentYear} {personalInfo.name}. All rights reserved.</span>
          </div>

          <div>
            <span className="text-accent/80">DESIGNED WITH MINIMAL EDITORIAL PRECISION</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
