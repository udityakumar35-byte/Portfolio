import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { LiquidButton } from '@/components/ui/liquid-glass-button';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 70;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-12 px-6 sm:px-8 lg:px-12 overflow-hidden bg-background"
    >
      {/* Background Subtle Grids & Cinematic Glow */}
      <div className="absolute inset-0 bg-grid-subtle opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 -right-20 w-[450px] h-[450px] bg-accent/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-[350px] h-[350px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Editorial Bar: Status & Edition */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 pt-4 border-b border-editorial-border/60 pb-4">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface/80 border border-editorial-border text-xs font-mono text-editorial-muted backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-white font-medium">Available</span>
          <span className="text-editorial-dim">•</span>
          <span>Internships & Collaborations</span>
        </motion.div>

        {/* Location & Social Metadata */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden sm:flex items-center gap-3 text-xs font-mono text-editorial-dim uppercase tracking-widest"
        >
          <span>India</span>
          <span>/</span>
          <a
            href={personalInfo.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors text-editorial-muted"
          >
            LinkedIn
          </a>
          <span>/</span>
          <a
            href={personalInfo.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors text-editorial-muted"
          >
            GitHub
          </a>
        </motion.div>
      </div>

      {/* Central Editorial Hero Canvas */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Bold Typography & Manifesto */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Subtitle / Discipline Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex items-center gap-2 text-xs sm:text-sm font-mono tracking-widest uppercase text-accent mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>{personalInfo.title}</span>
          </motion.div>

          {/* Main Name Heading: Massive Editorial Scale */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-7xl xl:text-8xl font-extrabold tracking-tight text-white leading-[0.95] mb-6"
          >
            UDITYA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-editorial-muted">
              KUMAR
            </span>
          </motion.h1>

          {/* Editorial Philosophy Statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-base sm:text-lg lg:text-xl text-editorial-muted font-normal leading-relaxed max-w-xl mb-8"
          >
            {personalInfo.shortBio}
          </motion.p>

          {/* Action Buttons: Magnetic, Clean, High Contrast */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <LiquidButton
              onClick={() => scrollTo('projects')}
              size="lg"
              className="group rounded-full px-7 py-3.5 bg-accent/90 text-white font-semibold text-xs sm:text-sm tracking-wider uppercase border border-accent/40 shadow-lg shadow-accent/25 hover:bg-accent hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center gap-2.5">
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </LiquidButton>

            <LiquidButton
              onClick={() => scrollTo('contact')}
              variant="outline"
              size="lg"
              className="rounded-full px-7 py-3.5 bg-surface/80 hover:bg-surface-hover text-white border border-editorial-border font-medium text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 hover:border-white/20"
            >
              <span>Contact Me</span>
            </LiquidButton>
          </motion.div>

          {/* Mini Tech Tokens Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-wrap items-center gap-2 pt-10 text-xs text-editorial-dim"
          >
            <span className="font-mono uppercase tracking-wider text-editorial-dim mr-2">Specialties:</span>
            {['Java SE/EE', 'Spring Boot', 'React', 'MySQL', 'JavaFX', 'Creative UI'].map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-editorial-muted font-mono"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Editorial Portrait & Architectural Card */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-sm sm:max-w-md"
          >
            {/* Ambient Backlight Frame */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-accent/30 via-transparent to-red-500/20 rounded-2xl blur-lg opacity-70" />

            {/* Editorial Frame Box */}
            <div className="relative rounded-2xl overflow-hidden bg-surface-card border border-white/10 shadow-2xl p-3">
              {/* Image Container with high contrast grade */}
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-neutral-900 group">
                <img
                  src="/profile.jpg"
                  alt="Uditya Kumar - Developer & Creative Technologist"
                  className="w-full h-full object-cover object-top filter grayscale contrast-110 brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                {/* Film grain vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />

                {/* Minimal Overlay Metadata in image (Elena Voss Style) */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-white/90">
                    DEV • 01
                  </span>
                  <span className="px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-accent font-medium">
                    STUDENT & BUILDER
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-black/75 backdrop-blur-md border border-white/10">
                  <p className="text-xs font-mono text-white/90 flex items-center justify-between">
                    <span>UDITYA KUMAR</span>
                    <span className="text-accent">INDIA</span>
                  </p>
                  <p className="text-[11px] text-editorial-muted mt-0.5">
                    Full Stack Java & Modern Interactive Web
                  </p>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-3 px-2 flex items-center justify-between text-xs font-mono text-editorial-dim">
                <div className="flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-accent" />
                  <span>Systems + Interfaces</span>
                </div>
                <span>Curiosity Driven</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar: Scroll Indicator & Coordinates */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="relative z-10 max-w-7xl mx-auto w-full pt-6 border-t border-editorial-border/60 flex items-center justify-between"
      >
        <button
          onClick={() => scrollTo('about')}
          className="group flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-editorial-muted hover:text-white transition-colors"
        >
          <span className="w-6 h-6 rounded-full border border-editorial-border flex items-center justify-center group-hover:border-accent group-hover:text-accent transition-colors">
            <ArrowDown className="w-3 h-3 animate-bounce" />
          </span>
          <span>Scroll To Explore</span>
        </button>

        <div className="text-xs font-mono text-editorial-dim">
          <span>SEC // 01 — INTRODUCTION</span>
        </div>
      </motion.div>
    </section>
  );
};
