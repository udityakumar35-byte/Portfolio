import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Layers, Compass, GraduationCap, Terminal } from 'lucide-react';
import { personalInfo } from '../data/personal';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-28 px-6 sm:px-8 lg:px-12 bg-background border-t border-editorial-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header with Editorial Meta */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 pb-6 border-b border-editorial-border/60">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent mb-2 block">
              // 02 — BIOGRAPHY & PHILOSOPHY
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
              ABOUT ME
            </h2>
          </div>
          <div className="max-w-xs text-xs font-mono text-editorial-dim">
            CRAFTING RESILIENT ARCHITECTURES WITH EMPATHETIC USER INTERFACES.
          </div>
        </div>

        {/* Editorial Grid: Main Narrative + Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Statement & Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="text-2xl sm:text-3xl font-light text-white leading-relaxed font-sans">
                {personalInfo.editorialAbout}
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="space-y-4 text-editorial-muted text-base leading-relaxed"
            >
              {personalInfo.detailedAbout.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Academic Credential Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="p-6 rounded-2xl bg-surface/60 border border-editorial-border/80 flex items-start gap-4"
            >
              <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 text-accent shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-widest text-accent">
                  Academic Pursuits
                </span>
                <h4 className="text-base font-semibold text-white">
                  {personalInfo.education.degree}
                </h4>
                <p className="text-xs text-editorial-muted">
                  {personalInfo.education.institution}
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>{personalInfo.education.status}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Information Blocks (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-editorial-dim block mb-2">
              Core Attributes
            </span>

            {/* Block 1: Location */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-5 rounded-xl bg-surface/50 border border-editorial-border/70 hover:border-white/20 transition-colors group"
            >
              <div className="flex items-center gap-3 text-editorial-dim mb-1 group-hover:text-accent transition-colors">
                <MapPin className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-wider">Location</span>
              </div>
              <p className="text-lg font-semibold text-white pl-7">{personalInfo.infoBlocks[0].value}</p>
            </motion.div>

            {/* Block 2: Internship */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-5 rounded-xl bg-surface/50 border border-editorial-border/70 hover:border-white/20 transition-colors group"
            >
              <div className="flex items-center gap-3 text-editorial-dim mb-1 group-hover:text-accent transition-colors">
                <Briefcase className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-wider">{personalInfo.infoBlocks[1].label}</span>
              </div>
              <p className="text-lg font-semibold text-white pl-7">{personalInfo.infoBlocks[1].value}</p>
            </motion.div>

            {/* Block 3: Main Stack */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-5 rounded-xl bg-surface/50 border border-editorial-border/70 hover:border-white/20 transition-colors group"
            >
              <div className="flex items-center gap-3 text-editorial-dim mb-1 group-hover:text-accent transition-colors">
                <Layers className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-wider">Main Stack</span>
              </div>
              <p className="text-lg font-semibold text-white pl-7">Java, Spring Boot, React</p>
            </motion.div>

            {/* Block 4: Interests */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="p-5 rounded-xl bg-surface/50 border border-editorial-border/70 hover:border-white/20 transition-colors group"
            >
              <div className="flex items-center gap-3 text-editorial-dim mb-1 group-hover:text-accent transition-colors">
                <Compass className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-wider">Interested In</span>
              </div>
              <p className="text-lg font-semibold text-white pl-7">AI, Web Development, UI/UX</p>
            </motion.div>

            {/* Core Working Philosophy Pill */}
            <div className="pt-4 px-2">
              <div className="flex items-center gap-3 text-xs text-editorial-dim font-mono">
                <Terminal className="w-4 h-4 text-accent" />
                <span>Clean Architecture • Pragmatic Delivery • Modern Standards</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
