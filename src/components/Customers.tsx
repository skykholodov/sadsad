/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, Landmark, Shield, Droplets, Signal, 
  ChevronDown, ChevronUp, Check, Briefcase, FileText 
} from 'lucide-react';
import { IMAGES } from '../data';
import { useLanguage } from '../i18n/LanguageContext';

export default function Customers() {
  const [selectedSectorId, setSelectedSectorId] = useState<string | null>('banking');
  const { t, data } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden border-b border-surface-container" id="customers">
      <div className="px-4 md:px-margin-desktop max-w-max-width mx-auto">
        
        {/* Title standard header */}
        <div className="mb-16 text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-brand-red bg-brand-red/5 px-2.5 py-1 rounded inline-block">
            {t('cust_tag')}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-widest text-on-surface">
            {t('cust_title')}
          </h2>
          <p className="font-sans text-sm sm:text-base text-secondary-text">
            {t('cust_desc')}
          </p>
        </div>

        {/* Sectors horizontal selection grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch mb-10">
          {data.CUSTOMERS.map((cust) => {
            const isSelected = selectedSectorId === cust.id;
            
            // Map corresponding vector graphic images from our verified asset URLs
            const imageSrc = 
              cust.id === 'banking' ? IMAGES.banking :
              cust.id === 'mvd' ? IMAGES.mvd :
              cust.id === 'government' ? IMAGES.government :
              cust.id === 'oilgas' ? IMAGES.oilgas : IMAGES.telecom;

            return (
              <button
                key={cust.id}
                onClick={() => setSelectedSectorId(isSelected ? null : cust.id)}
                className={`text-left flex flex-col p-6 sm:p-8 border rounded transition-all duration-300 group cursor-pointer ${
                  isSelected 
                    ? 'border-brand-red bg-brand-red/5 shadow' 
                    : 'border-surface-container-highest bg-surface-container-low hover:bg-white hover:border-inverse-surface'
                }`}
              >
                {/* Sector Icon Image with greyscale effects and dynamic transitions */}
                <div className="w-16 h-16 mb-6 flex items-center justify-center border-b border-transparent group-hover:border-brand-red transition-all">
                  <img 
                    alt={cust.title} 
                    className={`w-full h-full object-contain transition-all duration-500 ${
                      isSelected ? 'grayscale-0 scale-105' : 'grayscale group-hover:grayscale-0'
                    }`}
                    src={imageSrc}
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className={`font-display text-sm sm:text-base font-bold transition-colors ${
                      isSelected ? 'text-brand-red' : 'text-on-surface group-hover:text-brand-red'
                    }`}>
                      {cust.title}
                    </h3>
                    <p className="font-sans text-xs text-secondary-text leading-relaxed mt-2">
                      {cust.description}
                    </p>
                  </div>
                  
                  <div className="pt-4 flex items-center gap-1 text-[10px] font-mono font-bold tracking-wider uppercase text-inverse-surface mt-auto">
                    <span>{isSelected ? t('cust_close') : t('cust_open')}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'rotate-180' : ''}`} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Sector Case Study Details Drawer Card */}
        <AnimatePresence mode="wait">
          {selectedSectorId && (
            <motion.div
              key={selectedSectorId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="border border-surface-container-highest bg-surface-container-low rounded-lg p-6 sm:p-8 md:p-10 text-left relative overflow-hidden"
            >
              {/* Decorative side accent */}
              <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-red"></div>

              {(() => {
                const activeCust = data.CUSTOMERS.find(c => c.id === selectedSectorId);
                const activeCase = activeCust?.cases[0]; // grab primary case study

                if (!activeCase) return null;

                return (
                  <div className="grid md:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Column - Key Specs */}
                    <div className="md:col-span-7 space-y-6">
                      <div className="flex items-center gap-2 text-brand-red font-mono text-xs font-bold tracking-wide">
                        <Briefcase className="w-4 h-4" />
                        <span>{t('cust_case_tag')}</span>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-display text-xl sm:text-2xl font-extrabold text-inverse-surface tracking-tight leading-snug">
                          {activeCase.projectTitle}
                        </h4>
                        <p className="font-sans text-sm text-secondary-text leading-relaxed font-medium">
                          {activeCase.projectDesc}
                        </p>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-surface-container-highest">
                        <h5 className="font-display font-semibold text-xs text-on-surface uppercase tracking-wider flex items-center gap-1.5. font-mono">
                          <FileText className="w-4 h-4 text-brand-red" /> {t('cust_case_res')}
                        </h5>
                        <ul className="space-y-2 text-xs sm:text-sm font-sans font-medium text-on-surface">
                          {activeCase.results.map((result, idx) => (
                            <li key={idx} className="flex gap-2 items-start">
                              <Check className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                              <span>{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right Column - Status badge & contact referral callout */}
                    <div className="md:col-span-5 bg-white border border-surface-container-highest p-6 rounded-lg shadow-sm space-y-4">
                      <h4 className="font-display font-bold text-xs uppercase tracking-wider text-secondary-text border-b pb-2 font-mono">
                        {t('cust_cert_sla')}
                      </h4>

                      <div className="space-y-3 text-xs font-mono">
                        <div>
                          <span className="text-secondary-text uppercase">{t('cust_sector')}</span>
                          <span className="block font-bold text-on-surface mt-0.5 uppercase font-sans text-sm text-brand-red">{activeCust?.title}</span>
                        </div>
                        <div>
                          <span className="text-secondary-text uppercase">{t('cust_sec_level')}</span>
                          <span className="block font-bold text-on-surface mt-0.5">{t('cust_sec_val')}</span>
                        </div>
                        <div>
                          <span className="text-secondary-text uppercase">{t('cust_status')}</span>
                          <span className="inline-flex items-center gap-1 font-bold text-emerald-600 mt-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                            {t('cust_status_val')}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-secondary-text leading-relaxed">
                        {t('cust_status_desc')}
                      </p>
                    </div>

                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
