/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Cpu, ChevronRight } from 'lucide-react';
import { IMAGES } from '../data';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroProps {
  onOpenCalculator: (serviceId?: string) => void;
}

export default function Hero({ onOpenCalculator }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] md:min-h-[85vh] flex items-center overflow-hidden bg-inverse-surface py-16 md:py-0">
      {/* Radial patterned background of technological grid dots */}
      <div className="absolute inset-0 hero-pattern opacity-15 pointer-events-none"></div>

      {/* Parallax sliding background wrapper for the wide server room */}
      <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block opacity-35 pointer-events-none">
        <div className="relative w-full h-full">
          <img 
            alt={t('hero_title')} 
            className="w-full h-full object-cover" 
            src={IMAGES.hero}
            referrerPolicy="no-referrer"
          />
          {/* Transition gradient shading overlay to match background blending */}
          <div className="absolute inset-0 bg-gradient-to-r from-inverse-surface via-inverse-surface/40 to-transparent"></div>
        </div>
      </div>

      <div className="relative w-full px-4 md:px-margin-desktop max-w-max-width mx-auto z-10">
        <div className="max-w-2xl text-left">
          {/* Animated red pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-brand-red text-white font-mono text-xs font-semibold tracking-wider uppercase mb-6 rounded-xs"
          >
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            <span>{t('hero_badge')}</span>
          </motion.div>

          {/* Majestic display h1 */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 uppercase tracking-tight leading-[1.1] w-full md:w-[684px]"
          >
            {t('hero_title')}
          </motion.h1>

          {/* Systematic callout descriptor with branded red left border */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-surface-container-highest mb-10 leading-relaxed border-l-4 border-brand-red pl-6"
          >
            {t('hero_subtitle_1')} <br className="hidden sm:block" />
            {t('hero_subtitle_2')}
          </motion.p>

          {/* Action Call to Action Button Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 font-display"
          >
            {/* Primary button with dynamic shimmer animation */}
            <Link 
              className="group relative inline-flex items-center justify-center bg-brand-red text-white overflow-hidden px-10 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-brand-red-hover active:scale-97 transition-all text-center rounded-xs shadow shadow-brand-red/10 cursor-pointer" 
              to="/solutions"
            >
              <span className="relative z-10 flex items-center gap-2">
                {t('hero_btn_more')} 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </span>
              {/* Shimmer overlay effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer duration-1000"></span>
            </Link>

            <Link 
              className="inline-flex items-center justify-center border border-white/30 text-white px-10 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-white/10 active:scale-97 transition-all text-center rounded-xs cursor-pointer" 
              to="/about"
            >
              {t('hero_btn_about')}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
