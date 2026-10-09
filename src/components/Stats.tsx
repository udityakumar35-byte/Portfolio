import React from 'react';
import { motion } from 'framer-motion';
import { statsData } from '../data/stats';

export const Stats: React.FC = () => {
  return (
    <section className="relative py-24 px-6 sm:px-8 lg:px-12 bg-background border-t border-editorial-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center md:text-left mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-accent mb-2 block">
            // KEY METRICS & FOCUS
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            OUTPUT & MOMENTUM
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-editorial-border">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="lg:px-8 first:lg:pl-0 last:lg:pr-0 space-y-3 flex flex-col justify-between"
            >
              <div>
                <span className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white block mb-1">
                  {stat.value}
                </span>
                <h4 className="text-sm font-mono uppercase tracking-wider text-accent font-semibold">
                  {stat.label}
                </h4>
              </div>
              <p className="text-xs text-editorial-muted leading-relaxed font-sans">
                {stat.subtext}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
