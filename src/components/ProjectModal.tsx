import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, AlertCircle, Lightbulb, Activity, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Backdrop Blur & Dark Dimmer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface border border-white/10 shadow-2xl z-10 my-auto text-left"
          >
            {/* Sticky Header with Close button */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-5 bg-surface/90 backdrop-blur-md border-b border-editorial-border">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                  PROJECT {project.number}
                </span>
                <span className="text-editorial-dim">•</span>
                <span className="text-xs font-mono text-editorial-muted uppercase truncate max-w-[200px] sm:max-w-none">
                  {project.category}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-block text-[11px] font-mono text-editorial-dim mr-2">
                  PRESS ESC TO CLOSE
                </span>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-editorial-muted hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label="Close project modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 lg:p-10 space-y-10">
              {/* Hero Image Showcase */}
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h3 id="modal-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-editorial-muted mt-1 max-w-xl">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-wider uppercase backdrop-blur-md transition-all border border-white/10"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-lg shadow-accent/20"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Metrics Highlights Bar */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-surface-card border border-editorial-border flex items-center justify-between"
                    >
                      <div className="space-y-0.5">
                        <span className="text-[11px] font-mono uppercase text-editorial-dim tracking-wider">
                          {metric.label}
                        </span>
                        <p className="text-lg font-bold text-white font-mono">
                          {metric.value}
                        </p>
                      </div>
                      <Activity className="w-5 h-5 text-accent/60" />
                    </div>
                  ))}
                </div>
              )}

              {/* Deep-dive Overview */}
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                  Overview
                </span>
                <p className="text-base sm:text-lg text-editorial-light leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Problem Statement */}
                <div className="p-6 rounded-2xl bg-red-950/20 border border-red-500/20 space-y-3">
                  <div className="flex items-center gap-2.5 text-red-400">
                    <AlertCircle className="w-5 h-5" />
                    <h4 className="text-xs font-mono uppercase tracking-wider font-semibold">
                      The Problem
                    </h4>
                  </div>
                  <p className="text-sm text-editorial-light/90 leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                {/* Solution Architecture */}
                <div className="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 space-y-3">
                  <div className="flex items-center gap-2.5 text-emerald-400">
                    <Lightbulb className="w-5 h-5" />
                    <h4 className="text-xs font-mono uppercase tracking-wider font-semibold">
                      The Engineered Solution
                    </h4>
                  </div>
                  <p className="text-sm text-editorial-light/90 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                  Key Technical Features
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {project.keyFeatures.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-surface/50 border border-editorial-border/60"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-editorial-muted leading-snug">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Tag Array */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono uppercase tracking-widest text-editorial-dim font-semibold">
                  Technologies Utilized
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-surface-card border border-editorial-border text-xs font-mono text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer CTA in modal */}
              <div className="pt-6 border-t border-editorial-border flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-mono text-editorial-dim">
                  Engineered with Java, modern reactive web and clean architectural principles.
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-background hover:bg-accent hover:text-white transition-colors text-xs font-semibold tracking-wider uppercase"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
