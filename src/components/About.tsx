/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Brain, Percent, Users, Award, ShieldAlert, Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function About() {
  const { t, data } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden border-b border-surface-container" id="about">
      <div className="px-4 md:px-margin-desktop max-w-max-width mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Block - Mission and introduction text */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-brand-red bg-brand-red/5 px-2.5 py-1 rounded inline-block">
                {t('about_tag')}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-inverse-surface border-b border-brand-red w-fit pb-3">
                {t('about_title')}
              </h2>
            </div>
            
            <p className="font-sans text-base sm:text-lg text-secondary-text leading-relaxed">
              {t('about_p1_1')}<strong className="text-on-surface font-semibold">{t('about_p1_bold')}</strong>{t('about_p1_2')}
            </p>
            
            <p className="font-sans text-sm sm:text-base text-secondary-text leading-relaxed">
              {t('about_p2')}
            </p>

            {/* Quick trust metrics list */}
            <div className="grid grid-cols-2 gap-4 border-t border-surface-container pt-8 font-display">
              <div className="p-4 bg-surface-container-low rounded">
                <div className="text-2xl sm:text-3xl font-extrabold text-brand-red">{t('about_stat1_val')}</div>
                <div className="text-xs text-secondary-text uppercase font-semibold mt-1">{t('about_stat1_lbl')}</div>
              </div>
              <div className="p-4 bg-surface-container-low rounded">
                <div className="text-2xl sm:text-3xl font-extrabold text-inverse-surface">{t('about_stat2_val')}</div>
                <div className="text-xs text-secondary-text uppercase font-semibold mt-1">{t('about_stat2_lbl')}</div>
              </div>
            </div>
          </div>

          {/* Right Block - Three tactical value advantage boxes */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-xs uppercase tracking-widest text-secondary-text font-bold mb-6">
              {t('about_adv_title')}
            </h3>

            <div className="space-y-4">
              {data.ADVANTAGES.map((adv, index) => {
                // Map string names to official lucide components
                const IconComponent = 
                  adv.icon === 'Brain' ? Brain :
                  adv.icon === 'Percent' ? Percent : Users;

                return (
                  <motion.div
                    key={adv.id}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative p-6 sm:p-8 border border-surface-container-highest bg-surface-container-low/50 hover:bg-white hover:border-brand-red hover:shadow-lg transition-all duration-300 rounded"
                  >
                    <div className="flex items-start gap-6">
                      {/* Icon with hover red highlight */}
                      <div className="p-3 bg-white border border-surface-container border-b-2 rounded text-brand-red group-hover:bg-brand-red group-hover:text-white group-hover:border-brand-red transition-all duration-300">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="font-display font-bold text-base text-on-surface uppercase tracking-tight">
                          {adv.title}
                        </h4>
                        <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed">
                          {adv.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
