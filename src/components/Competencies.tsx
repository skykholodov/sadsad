/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Router, Check, ShieldAlert, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Competencies() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const { t, data } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-inverse-surface text-white overflow-hidden border-b border-black" id="competencies">
      <div className="px-4 md:px-margin-desktop max-w-max-width mx-auto">
        
        {/* Core Header */}
        <div className="mb-16 space-y-4">
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-brand-red-light bg-brand-red/10 border border-brand-red/30 px-2.5 py-1 rounded inline-block">
            {t('comp_tag')}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
            {t('comp_title')}
          </h2>
          {/* Animated width red underline */}
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '96px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-1.5 bg-brand-red"
          />
        </div>

        {/* Competencies Columns */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          
          {data.COMPETENCIES.map((comp, compIdx) => {
            const IconComponent = comp.id === 'infrastructure' ? Cpu : Router;
            return (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: compIdx * 0.15 }}
                className="p-8 sm:p-10 border-l-2 border-brand-red bg-white/5 hover:bg-white/10 transition-colors rounded-r shadow-lg relative overflow-hidden"
              >
                {/* Background watermarked layout */}
                <div className="absolute right-4 top-4 opacity-[0.03] text-white">
                  <IconComponent className="w-32 h-32 stroke-1" />
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-brand-red text-white rounded">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white m-0">
                    {comp.title}
                  </h3>
                </div>

                {/* Sub-items list */}
                <ul className="space-y-6">
                  {comp.items.map((item, itemIdx) => {
                    const uniqueId = `${comp.id}-${itemIdx}`;
                    const isHovered = hoveredItem === uniqueId;

                    return (
                      <li 
                        key={itemIdx} 
                        className="flex items-start gap-4 group cursor-help"
                        onMouseEnter={() => setHoveredItem(uniqueId)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        {/* Checkbox badge circle with rotation effect */}
                        <div className={`mt-1 p-1 rounded-full border transition-all duration-300 ${
                          isHovered 
                            ? 'bg-brand-red text-white border-brand-red rotate-12 scale-110' 
                            : 'bg-white/10 text-brand-red-light border-white/10'
                        }`}>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>

                        <div className="space-y-1">
                          <h4 className="font-display font-bold text-sm sm:text-base text-white group-hover:text-brand-red-light transition-colors">
                            {item.title}
                          </h4>
                          <p className="font-sans text-xs sm:text-sm text-surface-container-highest leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}

        </div>

        {/* Industrial certificates footnote block */}
        <div className="mt-12 p-6 border border-white/10 bg-white/5 rounded flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <ShieldAlert className="w-8 h-8 text-brand-red-light shrink-0" />
            <div className="text-left">
              <h5 className="font-display font-semibold text-sm uppercase">{t('comp_cert_title')}</h5>
              <p className="text-secondary-text text-xs mt-0.5">{t('comp_cert_desc')}</p>
            </div>
          </div>
          <div className="flex gap-3 text-xs font-mono font-bold tracking-wider text-surface-container-highest uppercase shrink-0">
            <span className="px-2 py-1 bg-white/10 rounded">ISO/IEC 11801</span>
            <span className="px-2 py-1 bg-white/10 rounded">Fluke DSX-8000</span>
          </div>
        </div>

      </div>
    </section>
  );
}
