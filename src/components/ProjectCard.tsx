import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Sparkles } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onSelect }) => {
  const isEven = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="group relative rounded-3xl bg-surface/40 border border-editorial-border hover:border-white/20 transition-all duration-500 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-8 lg:p-10">
        {/* Visual Preview / Media Column */}
        <div
          className={`lg:col-span-7 cursor-pointer ${
            isEven ? 'lg:order-2' : 'lg:order-1'
          }`}
          onClick={() => onSelect(project)}
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 group-hover:border-white/20 transition-all duration-500">
            {/* Image with smooth zoom on hover */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />

            {/* Dark gradient vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

            {/* Hover Action Badge */}
            <div className="absolute top-4 right-4 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-wider text-white group-hover:border-accent group-hover:text-accent transition-colors">
                <span>Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Floating Index Number inside thumbnail */}
            <div className="absolute bottom-4 left-4 z-10">
              <span className="font-display text-4xl sm:text-5xl font-black text-white/30 group-hover:text-white/60 transition-colors">
                {project.number}
              </span>
            </div>
          </div>
        </div>

        {/* Content & Metadata Column */}
        <div
          className={`lg:col-span-5 flex flex-col justify-between space-y-6 ${
            isEven ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="space-y-4">
            {/* Project Category Tag */}
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-accent font-semibold">
              <Sparkles className="w-3 h-3 text-accent" />
              <span>{project.category}</span>
            </div>

            {/* Title */}
            <h3
              onClick={() => onSelect(project)}
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight cursor-pointer hover:text-accent transition-colors"
            >
              {project.title}
            </h3>

            {/* Short Tagline & Summary */}
            <p className="text-sm sm:text-base text-editorial-muted leading-relaxed line-clamp-3">
              {project.description}
            </p>

            {/* Technology Capsule Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {project.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-editorial-light"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 5 && (
                <span className="px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-editorial-dim">
                  +{project.technologies.length - 5} more
                </span>
              )}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-editorial-border/60 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-background hover:bg-accent hover:text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 active:scale-95 shadow-sm shadow-white/5"
            >
              <span>View Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-card hover:bg-surface-hover text-editorial-muted hover:text-white border border-editorial-border text-xs font-mono uppercase tracking-wider transition-colors active:scale-95"
                aria-label={`View GitHub repository for ${project.title}`}
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}

            {project.liveUrl && project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 p-2.5 rounded-full bg-surface-card hover:bg-surface-hover text-editorial-muted hover:text-white border border-editorial-border transition-colors"
                aria-label={`View live demo for ${project.title}`}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};
