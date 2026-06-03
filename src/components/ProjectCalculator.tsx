/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, HardDrive, Network, Shield, Cable, 
  Building2, Check, ArrowRight, Settings, FileText, 
  X, CheckCircle, Calculator, Sparkles, Send 
} from 'lucide-react';
import { ContactFormData } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ProjectCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export default function ProjectCalculator({ isOpen, onClose, initialServiceId }: ProjectCalculatorProps) {
  const { t, data } = useLanguage();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [scale, setScale] = useState<string>('medium'); // small, medium, large, state
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Sync initial service if modal is opened from a specific "Order" button
  useEffect(() => {
    if (initialServiceId) {
      setSelectedServices([initialServiceId]);
    }
  }, [initialServiceId]);

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter(s => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (validationErrors[name]) {
      setValidationErrors({ ...validationErrors, [name]: '' });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = t('calc_err_name');
    if (!formData.company.trim()) errors.company = t('calc_err_comp');
    
    // Simple phone match: must contain digits
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      errors.phone = t('calc_err_phone');
    } else if (phoneDigits.length < 5) {
      errors.phone = t('calc_err_phone_fmt');
    }

    if (!formData.email.trim()) {
      errors.email = t('calc_err_email');
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = t('calc_err_email_fmt');
    }

    if (selectedServices.length === 0) {
      errors.services = t('calc_err_srv');
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call to process quote submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  // Dynamic recommendations depending on selections
  const getScaleLabel = (sc: string) => {
    switch (sc) {
      case 'small': return t('calc_scale_sm_lbl');
      case 'medium': return t('calc_scale_md_lbl');
      case 'large': return t('calc_scale_lg_lbl');
      case 'state': return t('calc_scale_xl_lbl');
      default: return '';
    }
  };

  const getEstimatedTimeline = () => {
    const servicesCount = selectedServices.length;
    if (servicesCount === 0) return t('calc_req_sys');
    let baseWeeks = 2;
    if (scale === 'medium') baseWeeks = 4;
    if (scale === 'large') baseWeeks = 8;
    if (scale === 'state') baseWeeks = 12;

    const addedWeeks = servicesCount * 1.5;
    return `${Math.round(baseWeeks + addedWeeks * 0.7)} - ${Math.round(baseWeeks + addedWeeks * 1.2)} ${t('calc_weeks')}`;
  };

  const getSLAOffer = () => {
    if (scale === 'state' || scale === 'large') {
      return t('calc_sla_gold');
    }
    return t('calc_sla_std');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden" id="calculator-portal">
          {/* Overlay background */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          />

          {/* Calculator drawer panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-4xl h-full bg-background shadow-2xl flex flex-col z-10 border-l border-surface-container-highest"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-surface-container-highest bg-inverse-surface text-white">
              <div className="flex items-center gap-3">
                <Calculator className="w-6 h-6 text-brand-red-light" />
                <div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight">{t('calc_tag')}</h3>
                  <p className="text-xs text-surface-container font-mono">{t('calc_ver')}</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-surface-container-highest hover:text-white"
                aria-label={t('close_btn')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inner Content Area */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="grid md:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column - Systems selection & scale */}
                  <div className="md:col-span-7 space-y-6">
                    <div>
                      <h4 className="font-display font-semibold text-lg text-on-surface mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-6 bg-brand-red block"></span>
                        {t('calc_step1')}
                      </h4>
                      <p className="text-xs text-secondary-text mb-4">
                        {t('calc_step1_desc')}
                      </p>
                      
                      <div className="grid sm:grid-cols-1 gap-3">
                        {data.SOLUTIONS.map(sol => {
                          const isSelected = selectedServices.includes(sol.id);
                          const IconComponent = 
                            sol.id === 'cod' ? Database :
                            sol.id === 'shd' ? HardDrive :
                            sol.id === 'networks' ? Network :
                            sol.id === 'security' ? Shield : Cable;

                          return (
                            <button
                              key={sol.id}
                              type="button"
                              onClick={() => toggleService(sol.id)}
                              className={`flex items-start gap-4 p-4 text-left border rounded transition-all duration-300 group ${
                                isSelected 
                                  ? 'border-brand-red bg-brand-red/5 shadow-xs' 
                                  : 'border-surface-container-highest bg-white hover:border-inverse-surface'
                              }`}
                            >
                              <div className={`p-2.5 rounded transition-colors ${
                                isSelected ? 'bg-brand-red text-white' : 'bg-surface-container-low text-secondary-text group-hover:bg-surface-container-high'
                              }`}>
                                <IconComponent className="w-5 h-5" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <span className="font-semibold text-sm text-on-surface uppercase tracking-tight">{sol.title}</span>
                                  {isSelected && <CheckCircle className="w-4 h-4 text-brand-red shrink-0" />}
                                </div>
                                <p className="text-xs text-secondary-text mt-1 line-clamp-2">{sol.description}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      {validationErrors.services && (
                        <p className="text-xs text-brand-red mt-2 font-mono flex items-center gap-1">
                          <X className="w-3.5 h-3.5" /> {validationErrors.services}
                        </p>
                      )}
                    </div>

                    <div className="border-t border-surface-container-highest pt-6">
                      <h4 className="font-display font-semibold text-lg text-on-surface mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-6 bg-brand-red block"></span>
                        {t('calc_step2')}
                      </h4>
                      <p className="text-xs text-secondary-text mb-4">
                        {t('calc_step2_desc')}
                      </p>
                      
                      <div className="grid sm:grid-cols-2 gap-3 font-display">
                        {[
                          { id: 'small', label: t('calc_scale_sm_lbl'), tag: t('calc_scale_sm_tag') },
                          { id: 'medium', label: t('calc_scale_md_lbl'), tag: t('calc_scale_md_tag') },
                          { id: 'large', label: t('calc_scale_lg_lbl'), tag: t('calc_scale_lg_tag') },
                          { id: 'state', label: t('calc_scale_xl_lbl'), tag: t('calc_scale_xl_tag') },
                        ].map(item => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setScale(item.id)}
                            className={`p-4 text-left border rounded transition-all duration-300 flex flex-col justify-between ${
                              scale === item.id 
                                ? 'border-inverse-surface bg-inverse-surface/5 font-semibold' 
                                : 'border-surface-container-highest bg-white hover:border-surface-container-highest/80'
                            }`}
                          >
                            <span className="text-xs text-secondary-text uppercase font-mono">{item.tag}</span>
                            <span className="text-sm mt-1 text-on-surface leading-tight">{item.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Recommendation preview & Contact Form */}
                  <div className="md:col-span-5 space-y-6">
                    {/* Live Tech Estimator Preview */}
                    <div className="bg-surface-container-low border border-surface-container-highest p-5 rounded">
                      <h5 className="font-display font-semibold text-xs tracking-wider uppercase text-secondary-text mb-4 flex items-center gap-1.5 font-mono">
                        <Sparkles className="w-3.5 h-3.5 text-brand-red" /> {t('calc_pre_title')}
                      </h5>
                      
                      <div className="space-y-4 text-xs font-mono">
                        <div>
                          <div className="text-secondary-text uppercase">{t('calc_pre_scale')}</div>
                          <div className="font-bold text-on-surface mt-0.5">{getScaleLabel(scale)}</div>
                        </div>

                        <div>
                          <div className="text-secondary-text uppercase">{t('calc_pre_pos')}</div>
                          <div className="font-bold text-on-surface mt-0.5">
                            {selectedServices.length > 0 ? (
                              <div className="flex flex-wrap gap-1 mt-1 font-sans">
                                {selectedServices.map(sid => {
                                  const name = data.SOLUTIONS.find(s => s.id === sid)?.title.split(' ')[0] || '';
                                  return (
                                    <span key={sid} className="bg-white px-2 py-0.5 border border-surface-container-highest rounded text-[10px] uppercase font-bold text-brand-red">
                                      {name}
                                    </span>
                                  );
                                })}
                              </div>
                            ) : (
                              <span className="text-brand-red font-semibold">{t('calc_pre_none')}</span>
                            )}
                          </div>
                        </div>

                        <div>
                          <div className="text-secondary-text uppercase">{t('calc_pre_time')}</div>
                          <div className="font-bold text-on-surface mt-0.5">{getEstimatedTimeline()}</div>
                        </div>

                        <div>
                          <div className="text-secondary-text uppercase">{t('calc_pre_sla')}</div>
                          <div className="font-bold text-brand-red mt-0.5">{getSLAOffer()}</div>
                        </div>
                      </div>
                    </div>

                    {/* Contact detail fields */}
                    <div className="space-y-4">
                      <h4 className="font-display font-semibold text-lg text-on-surface border-b pb-2">
                        {t('calc_step3')}
                      </h4>

                      <div>
                        <label className="block text-xs font-semibold text-on-surface uppercase mb-1">{t('calc_f_name')}</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full text-sm px-3 py-2 border border-surface-container-highest rounded focus:outline-none focus:border-brand-red bg-white"
                          placeholder={t('calc_f_name_ph')}
                        />
                        {validationErrors.name && (
                          <p className="text-xs text-brand-red mt-1 font-mono">{validationErrors.name}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-on-surface uppercase mb-1">{t('calc_f_comp')}</label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full text-sm px-3 py-2 border border-surface-container-highest rounded focus:outline-none focus:border-brand-red bg-white"
                        />
                        {validationErrors.company && (
                          <p className="text-xs text-brand-red mt-1 font-mono">{validationErrors.company}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-on-surface uppercase mb-1">{t('calc_f_phone')}</label>
                          <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full text-sm px-3 py-2 border border-surface-container-highest rounded focus:outline-none focus:border-brand-red bg-white"
                            placeholder="+7 (777) 123-4567"
                          />
                          {validationErrors.phone && (
                            <p className="text-xs text-brand-red mt-1 font-mono">{validationErrors.phone}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-on-surface uppercase mb-1">{t('calc_f_email')}</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full text-sm px-3 py-2 border border-surface-container-highest rounded focus:outline-none focus:border-brand-red bg-white"
                          />
                          {validationErrors.email && (
                            <p className="text-xs text-brand-red mt-1 font-mono">{validationErrors.email}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-on-surface uppercase mb-1">{t('calc_f_msg')}</label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={3}
                          className="w-full text-sm px-3 py-2 border border-surface-container-highest rounded focus:outline-none focus:border-brand-red bg-white resize-none"
                          placeholder={t('calc_f_msg_ph')}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-brand-red text-white py-3.5 px-4 rounded font-display font-semibold transition-all hover:bg-brand-red-hover flex items-center justify-center gap-2 active:scale-98 cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            {t('calc_sub_btn_ing')}
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            {t('calc_sub_btn')}
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                </form>
              ) : (
                /* Success view - Beautiful receipt summary simulation */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-2xl mx-auto space-y-6 text-center py-8"
                >
                  <div className="inline-flex p-4 bg-green-50 rounded-full text-green-600 border border-green-200">
                    <Check className="w-12 h-12" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-on-surface">
                      {t('calc_suc_title')}
                    </h3>
                    <p className="text-secondary-text text-sm">
                      {t('calc_suc_desc')}
                    </p>
                  </div>

                  {/* Summary ticket receipt representation */}
                  <div className="bg-white border rounded shadow-md text-left overflow-hidden">
                    <div className="bg-inverse-surface p-4 text-white font-mono text-xs flex justify-between">
                      <span>{t('calc_rcpt_title')}</span>
                      <span>PRE-SPEC-#{Math.floor(Math.random() * 900000 + 100000)}</span>
                    </div>

                    <div className="p-6 space-y-4 font-mono text-xs text-secondary-text border-b border-dashed">
                      <div className="flex justify-between border-b pb-1">
                        <span className="uppercase">{t('calc_rcpt_client')}</span>
                        <span className="text-on-surface font-bold">{formData.name}</span>
                      </div>
                      <div className="flex justify-between border-b pb-1">
                        <span className="uppercase">{t('calc_rcpt_org')}</span>
                        <span className="text-on-surface font-bold">{formData.company}</span>
                      </div>
                      <div className="flex justify-between border-b pb-1">
                        <span className="uppercase">{t('calc_rcpt_cont')}</span>
                        <span className="text-on-surface font-bold">{formData.phone} / {formData.email}</span>
                      </div>
                      <div className="flex justify-between border-b pb-1">
                        <span className="uppercase">{t('calc_rcpt_scale')}</span>
                        <span className="text-on-surface font-bold uppercase">{getScaleLabel(scale)}</span>
                      </div>
                      <div className="flex justify-between border-b pb-1">
                        <span className="uppercase">{t('calc_rcpt_sla')}</span>
                        <span className="text-brand-red font-bold uppercase">{getSLAOffer()}</span>
                      </div>
                      <div className="flex justify-between border-b pb-1">
                        <span className="uppercase">{t('calc_rcpt_time')}</span>
                        <span className="text-on-surface font-bold font-sans">{getEstimatedTimeline()}</span>
                      </div>
                    </div>

                    <div className="p-6 bg-surface-container-low">
                      <h6 className="font-sans font-bold text-xs uppercase tracking-wider text-on-surface mb-3">{t('calc_rcpt_req')}</h6>
                      <ul className="space-y-2 text-xs">
                        {selectedServices.map(sid => {
                          const s = data.SOLUTIONS.find(sol => sol.id === sid);
                          return (
                            <li key={sid} className="flex gap-2 items-center text-on-surface">
                              <Check className="w-4 h-4 text-brand-red shrink-0" />
                              <span className="font-semibold uppercase font-mono">{s?.title}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="p-4 bg-surface-container-highest text-center text-[10px] text-secondary-text font-mono uppercase">
                      {t('calc_rcpt_cpy')} {new Date().getFullYear()}
                    </div>
                  </div>

                  <div className="flex gap-4 justify-center">
                    <button
                      onClick={() => {
                        // Reset forms
                        setIsSuccess(false);
                        setSelectedServices([]);
                        setFormData({ name: '', company: '', phone: '', email: '', message: '' });
                      }}
                      className="px-6 py-2.5 border border-surface-container-highest text-on-surface rounded font-display text-xs font-bold hover:bg-surface-container-low cursor-pointer"
                    >
                      {t('calc_btn_new')}
                    </button>
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 bg-inverse-surface text-white rounded font-display text-xs font-bold hover:bg-neutral-800 cursor-pointer"
                    >
                      {t('calc_btn_home')}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
