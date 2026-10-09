import React, { useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { projectsData } from '../data/projects';
import { Project } from '../types';
import { Layers } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-28 px-6 sm:px-8 lg:px-12 bg-background border-t border-editorial-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 pb-6 border-b border-editorial-border/60">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent mb-2 block">
              // 03 — PORTFOLIO ARCHIVES
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
              SELECTED WORK
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-editorial-dim">
            <Layers className="w-4 h-4 text-accent" />
            <span>{projectsData.length.toString().padStart(2, '0')} FEATURED CASE STUDIES & APPLICATIONS</span>
          </div>
        </div>

        {/* Project Cards Stack */}
        <div className="space-y-12 sm:space-y-16">
          {projectsData.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      </div>

      {/* Detail Overlay / Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
