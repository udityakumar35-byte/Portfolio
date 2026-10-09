import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategoriesData } from '../data/skills';
import { Cpu, Terminal, Database, Layout, Wrench, Check } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  LANGUAGES: <Terminal className="w-5 h-5 text-accent" />,
  BACKEND: <Database className="w-5 h-5 text-accent" />,
  FRONTEND: <Layout className="w-5 h-5 text-accent" />,
  'TOOLS & ECOSYSTEM': <Wrench className="w-5 h-5 text-accent" />,
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('ALL');

  const categories = ['ALL', ...skillCategoriesData.map((c) => c.category)];

  const filteredCategories =
    activeTab === 'ALL'
      ? skillCategoriesData
      : skillCategoriesData.filter((c) => c.category === activeTab);

  return (
    <section id="skills" className="relative py-28 px-6 sm:px-8 lg:px-12 bg-background border-t border-editorial-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 pb-6 border-b border-editorial-border/60">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent mb-2 block">
              // 04 — CAPABILITIES & STACK
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
              EXPERTISE
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-editorial-dim">
            <Cpu className="w-4 h-4 text-accent" />
            <span>MODERN SYSTEM ARCHITECTURES & TOOLING</span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 ${
                activeTab === cat
                  ? 'bg-white text-background font-bold shadow-sm'
                  : 'bg-surface/60 text-editorial-muted hover:text-white hover:bg-surface-hover border border-editorial-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCategories.map((categoryGroup, groupIdx) => (
            <motion.div
              key={categoryGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: groupIdx * 0.1 }}
              className="p-8 rounded-3xl bg-surface/50 border border-editorial-border hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between pb-4 mb-3 border-b border-editorial-border/60">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20">
                      {categoryIcons[categoryGroup.category] || <Terminal className="w-5 h-5 text-accent" />}
                    </div>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-wide">
                        {categoryGroup.category}
                      </h3>
                      <span className="text-[11px] font-mono text-editorial-dim">
                        {categoryGroup.skills.length} Technical Proficiencies
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-editorial-muted mb-6 leading-relaxed">
                  {categoryGroup.description}
                </p>

                {/* Skills Itemized List */}
                <div className="space-y-3">
                  {categoryGroup.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl bg-surface-card/60 hover:bg-surface-hover border border-white/[0.04] hover:border-white/10 transition-colors gap-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${skill.highlight ? 'bg-accent' : 'bg-editorial-dim'}`} />
                        <span className="text-sm font-semibold text-white tracking-wide font-sans">
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono uppercase bg-accent/15 text-accent border border-accent/20">
                            Primary
                          </span>
                        )}
                      </div>

                      {skill.description && (
                        <span className="text-xs font-mono text-editorial-muted/80 text-left sm:text-right group-hover:text-editorial-light transition-colors">
                          {skill.description}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Decorative Bar */}
              <div className="pt-6 mt-6 border-t border-editorial-border/40 flex items-center justify-between text-[11px] font-mono text-editorial-dim">
                <span>VERIFIED SKILLSET</span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <Check className="w-3.5 h-3.5" />
                  <span>Production Ready</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
