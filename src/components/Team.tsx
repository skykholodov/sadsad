/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { User, MapPin, Phone, Mail, FileSignature, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface TeamProps {
  onOpenCalculator: (serviceId?: string) => void;
}

export default function Team({ onOpenCalculator }: TeamProps) {
  const { t, data } = useLanguage();
  return (
    <section className="py-20 md:py-32 bg-surface-container-low border-t border-surface-container overflow-hidden" id="team">
      <div className="px-4 md:px-margin-desktop max-w-max-width mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Team of Experts (Span 8) */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4 text-left">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-brand-red bg-brand-red/5 px-2.5 py-1 rounded inline-block">
                {t('team_tag')}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-on-surface m-0">
                {t('team_title')}
              </h2>
              <p className="font-sans text-sm sm:text-base text-secondary-text">
                {t('team_desc')}
              </p>
            </div>

            {/* Team Members Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {data.TEAM.map((member, idx) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex gap-6 items-center p-6 bg-white border border-surface-container-highest hover:border-brand-red hover:shadow-md transition-all duration-300 group rounded"
                >
                  {/* User Icon Column */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-surface-container-highest/60 rounded flex items-center justify-center shrink-0 relative overflow-hidden group-hover:bg-brand-red/5 group-hover:scale-105 transition-all">
                    <User className="w-8 h-8 sm:w-10 sm:h-10 text-secondary-text group-hover:text-brand-red transition-colors" />
                  </div>

                  {/* Profile Info */}
                  <div className="text-left font-display">
                    <h4 className="font-bold text-sm sm:text-base text-on-surface m-0 select-text">
                      {member.name}
                    </h4>
                    <p className="text-[10px] sm:text-xs text-brand-red font-semibold uppercase tracking-wider mt-1 select-text">
                      {member.role}
                    </p>
                    <p className="text-[10px] sm:text-xs text-secondary-text font-mono uppercase tracking-tight mt-1.5 leading-tight select-text">
                      {t('team_expert_prefix')} {member.expertIn}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Detail Card (Span 4) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 bg-inverse-surface p-8 sm:p-10 text-white flex flex-col justify-between border-t-4 border-brand-red shadow-xl rounded"
          >
            <div className="space-y-10">
              <div className="space-y-2 text-left">
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white m-0">
                  {t('team_contacts')}
                </h3>
                <span className="text-[9px] font-mono text-secondary-text tracking-widest uppercase block border-b border-white/5 pb-2">
                  {t('team_contacts_247')}
                </span>
              </div>

              {/* Direct Info Fields */}
              <div className="space-y-8 text-left">
                
                {/* Address block */}
                <div className="flex gap-4 items-start group">
                  <div className="p-2 border border-white/10 rounded group-hover:bg-brand-red group-hover:text-white transition-colors text-brand-red shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <h5 className="font-mono text-[10px] text-surface-container-highest uppercase tracking-wider">{t('team_address_lbl')}</h5>
                    <p className="font-sans text-xs sm:text-sm text-white select-all">
                      {t('team_address_val')}
                    </p>
                  </div>
                </div>

                {/* Telephone block */}
                <div className="flex gap-4 items-start group">
                  <div className="p-2 border border-white/10 rounded group-hover:bg-brand-red group-hover:text-white transition-colors text-brand-red shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <h5 className="font-mono text-[10px] text-surface-container-highest uppercase tracking-wider">{t('team_phone_lbl')}</h5>
                    <p className="font-display font-extrabold text-lg sm:text-xl text-white select-all hover:text-brand-red-light transition-colors">
                      +7 (727) 312 00 00
                    </p>
                  </div>
                </div>

                {/* Email block */}
                <div className="flex gap-4 items-start group">
                  <div className="p-2 border border-white/10 rounded group-hover:bg-brand-red group-hover:text-white transition-colors text-brand-red shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <h5 className="font-mono text-[10px] text-surface-container-highest uppercase tracking-wider">{t('team_email_lbl')}</h5>
                    <p className="font-mono text-xs sm:text-sm text-white hover:text-brand-red-light transition-colors select-all">
                      info@areal-trans.kz
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Direct Calculator open CTA */}
            <div className="mt-12">
              <button 
                onClick={() => onOpenCalculator()}
                className="w-full bg-brand-red py-4 text-xs font-display font-bold uppercase tracking-widest text-white hover:bg-brand-red-hover active:scale-97 transition-all flex items-center justify-center gap-2 rounded shadow-md group border border-brand-red cursor-pointer"
              >
                <FileSignature className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
                {t('team_submit_btn')}
              </button>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
