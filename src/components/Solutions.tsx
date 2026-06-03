/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, HardDrive, Network, Shield, Cable, 
  ArrowUpRight, ChevronRight, CheckCircle2 
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface SolutionsProps {
  onOpenCalculator: (serviceId?: string) => void;
}

export default function Solutions({ onOpenCalculator }: SolutionsProps) {
  const [activeSolutionId, setActiveSolutionId] = useState<string | null>(null);
  const { t, data } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-surface-container-low border-b border-surface-container" id="solutions">
      <div className="px-4 md:px-margin-desktop max-w-max-width mx-auto">
        
        {/* Solutions Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-brand-red bg-brand-red/5 px-2.5 py-1 rounded inline-block">
            {t('sol_tag')}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-on-surface">
            {t('sol_title')}
          </h2>
          <p className="font-sans text-sm sm:text-base text-secondary-text">
            {t('sol_desc')}
          </p>
        </div>

        {/* Bento Board Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          
          {data.SOLUTIONS.map((sol, index) => {
            const isExpanded = activeSolutionId === sol.id;
            const isLarge = sol.id === 'cod' || sol.id === 'shd';

            // Map corresponding system icons
            const IconComponent = 
              sol.id === 'cod' ? Database :
              sol.id === 'shd' ? HardDrive :
              sol.id === 'networks' ? Network :
              sol.id === 'security' ? Shield : Cable;

            return (
              <motion.div
                key={sol.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col justify-between p-6 sm:p-8 bg-white border rounded transition-all duration-300 relative overflow-hidden group ${
                  isExpanded ? 'border-brand-red shadow-lg ring-1 ring-brand-red/25' : 'border-surface-container-highest hover:border-inverse-surface hover:shadow-md'
                } ${
                  isLarge ? 'md:col-span-3' : 'md:col-span-2'
                }`}
              >
                {/* Tech logo background watermark (only on large item headers) */}
                {isLarge && (
                  <div className="absolute -right-8 -bottom-8 text-surface-container-high/30 pointer-events-none transition-transform duration-700 group-hover:scale-110">
                    <IconComponent className="w-48 h-48 stroke-1" />
                  </div>
                )}

                <div className="relative z-10 space-y-4 flex-1">
                  {/* Top line identifier */}
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-surface-container text-brand-red border border-surface-container-highest border-b-2 rounded group-hover:bg-brand-red group-hover:text-white group-hover:border-brand-red transition-colors">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    
                    <span className="text-[10px] font-mono text-secondary-text tracking-widest font-semibold uppercase">
                      {t('sol_tech_spec')}
                    </span>
                  </div>

                  {/* Text representation */}
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-on-surface">
                      {sol.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed">
                      {sol.description}
                    </p>
                  </div>

                  {/* Expand / Collapse specifications */}
                  <div className="pt-2">
                    <button
                      onClick={() => setActiveSolutionId(isExpanded ? null : sol.id)}
                      className="text-xs font-mono font-bold text-inverse-surface hover:text-brand-red transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? t('sol_spec_col') : t('sol_spec_exp')}</span>
                      <ChevronRight className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden mt-3 pt-3 border-t border-dashed border-surface-container-highest"
                        >
                          <ul className="space-y-2">
                            {sol.details.map((detail, dIdx) => (
                              <li key={dIdx} className="flex gap-2 items-start text-xs text-secondary-text font-sans">
                                <CheckCircle2 className="w-3.5 h-3.5 text-brand-red shrink-0 mt-0.5" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Submit Action specific selector */}
                <div className="relative z-10 pt-6 mt-6 border-t border-surface-container/60 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-secondary-text font-semibold uppercase">
                    {t('sol_areal')}
                  </span>
                  
                  <button
                    onClick={() => onOpenCalculator(sol.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase text-brand-red tracking-wider hover:text-brand-red-hover cursor-pointer"
                  >
                    <span>{t('sol_build')}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
