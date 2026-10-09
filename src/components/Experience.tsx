import React from 'react';
import { motion } from 'framer-motion';
import { journeyData } from '../data/experience';
import { certificationsData } from '../data/certifications';
import { Milestone, CheckCircle, Award, ExternalLink } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-28 px-6 sm:px-8 lg:px-12 bg-background border-t border-editorial-border">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Main Section Header */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-20 pb-6 border-b border-editorial-border/60">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent mb-2 block">
                // 05 — CHRONOLOGY & LEARNING PATH
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                JOURNEY
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-editorial-dim">
              <Milestone className="w-4 h-4 text-accent" />
              <span>CONTINUOUS EVOLUTION & ENGINEERING CRAFT</span>
            </div>
          </div>

          {/* Vertical Timeline */}
          <div className="relative border-l border-editorial-border/80 ml-4 sm:ml-32 md:ml-40 space-y-16">
            {journeyData.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pl-8 sm:pl-12 group"
              >
                {/* Timeline Marker Node */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-editorial-muted group-hover:border-accent group-hover:bg-accent transition-colors duration-300" />

                {/* Date Indicator on the left for larger screens */}
                <div className="sm:absolute sm:-left-36 md:-left-44 top-1 text-xs font-mono tracking-wider text-accent uppercase font-semibold mb-2 sm:mb-0">
                  {item.period}
                </div>

                {/* Card Container */}
                <div className="p-6 sm:p-8 rounded-2xl bg-surface/40 border border-editorial-border group-hover:border-white/20 transition-all duration-300">
                  {/* Role Type Tag */}
                  <div className="text-[11px] font-mono uppercase tracking-widest text-editorial-dim mb-1">
                    {item.roleType}
                  </div>

                  {/* Title & Institution */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm font-mono text-accent/90 mb-4">
                    {item.institution}
                  </p>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-editorial-muted leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Key Accomplishments / Highlights */}
                  <div className="space-y-2 mb-6">
                    {item.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-editorial-light/90">
                        <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies badge pill row */}
                  {item.techStack && item.techStack.length > 0 && (
                    <div className="pt-4 border-t border-editorial-border/60 flex flex-wrap gap-2">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-editorial-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Verified Credentials & Certifications Grid */}
        <div className="pt-12 border-t border-editorial-border/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 pb-6 border-b border-editorial-border/60">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent mb-2 block">
                // VERIFIED INDUSTRY CREDENTIALS
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                CERTIFICATIONS & BADGES
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-editorial-dim">
              <Award className="w-4 h-4 text-accent" />
              <span>CISCO NETWORKING ACADEMY • CODEALPHA</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.map((cert, cIdx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: cIdx * 0.08 }}
                className="p-6 rounded-2xl bg-surface/50 border border-editorial-border hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                      <Award className="w-5 h-5" />
                    </div>
                    {cert.postUrl && (
                      <a
                        href={cert.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-editorial-dim hover:text-accent transition-colors"
                        aria-label={`View LinkedIn post for ${cert.title}`}
                      >
                        <span>Verified</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold block mb-1">
                    {cert.issuer} {cert.period ? `• ${cert.period}` : ''}
                  </span>

                  <h4 className="font-display text-lg font-bold text-white tracking-tight mb-2 group-hover:text-accent transition-colors">
                    {cert.title}
                  </h4>

                  <p className="text-xs text-editorial-muted leading-relaxed mb-4">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-editorial-border/40 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] border border-white/[0.06] text-editorial-light"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
