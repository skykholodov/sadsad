/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, PhoneCall, ChevronRight, ChevronDown } from 'lucide-react';
import { IMAGES } from '../data';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage, Lang } from '../i18n/LanguageContext';

interface HeaderProps {
  onOpenCalculator: (serviceId?: string) => void;
}

export default function Header({ onOpenCalculator }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang: activeLang, setLang: setActiveLang, t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t('nav_about'), href: '/about' },
    { label: t('nav_solutions'), href: '/solutions' },
    { label: t('nav_competencies'), href: '/competencies' },
    { label: t('nav_customers'), href: '/customers' },
    { label: t('nav_team'), href: '/team' },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header 
      id="main-header"
      className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md h-16 border-surface-container-highest' 
          : 'bg-white h-20 border-surface-container/30'
      }`}
    >
      <nav className="flex justify-between items-center w-full px-4 md:px-margin-desktop max-w-max-width mx-auto h-full">
        {/* Logo Section */}
        <div className="flex items-center gap-4">
          <Link to="/" className="block group relative overflow-hidden" onClick={closeMenu}>
            <img 
              alt={t('brand_name')} 
              className="h-10 md:h-12 w-auto object-contain transition-all duration-500 group-hover:brightness-110" 
              src={IMAGES.logo}
              referrerPolicy="no-referrer"
            />
            {/* Logo shine shimmer effect on hover */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/45 to-transparent -translate-x-full group-hover:animate-shimmer duration-1000"></span>
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link 
                key={link.label}
                className={`transition-colors font-sans text-sm font-medium relative group py-2 ${
                  isActive ? 'text-brand-red' : 'text-secondary-text hover:text-brand-red'
                }`}
                to={link.href}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-brand-red transition-all duration-300 ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            );
          })}
        </div>

        {/* Language Selector & CTA */}
        <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
          <div className="hidden lg:block relative group">
            <button className="flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-widest text-on-surface hover:text-brand-red transition-colors py-2">
              {activeLang}
              <ChevronDown className="w-3 h-3 text-secondary-text group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-white border border-surface-container-highest rounded shadow-lg flex flex-col min-w-[80px] overflow-hidden">
                {(['RU', 'KZ', 'EN'] as Lang[]).map(lang => (
                  <button
                    key={lang}
                    onClick={() => setActiveLang(lang)}
                    className={`px-4 py-2 text-[10px] text-center font-mono font-bold uppercase tracking-widest transition-colors ${
                      activeLang === lang 
                        ? 'bg-brand-red/5 text-brand-red' 
                        : 'text-secondary-text hover:bg-surface-container-low hover:text-on-surface'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Vertical Divider */}
          <div className="hidden lg:block w-px h-6 bg-surface-container-highest border-r border-white/80"></div>

          <button 
            onClick={() => onOpenCalculator()}
            className="hidden sm:inline-flex items-center gap-2 bg-brand-red text-white hover:bg-brand-red-hover active:scale-95 transition-all duration-300 px-5 py-2 rounded text-xs uppercase font-display font-bold tracking-wider cursor-pointer shadow-sm hover:shadow"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            {t('contact_btn')}
          </button>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-on-surface hover:bg-surface-container-low rounded transition-colors"
            aria-label={t('toggle_menu')}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden absolute top-full left-0 w-full bg-white border-b border-surface-container-highest shadow-xl overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.href;
                  return (
                    <Link 
                      key={link.label}
                      className={`flex justify-between items-center transition-colors font-display text-base font-semibold border-b border-surface-container/50 py-2.5 ${
                        isActive ? 'text-brand-red' : 'text-on-surface hover:text-brand-red'
                      }`}
                      to={link.href}
                      onClick={closeMenu}
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-secondary-text" />
                    </Link>
                  );
                })}
              </div>

              {/* Mobile Language Selector */}
              <div className="flex items-center justify-center gap-4 py-2 mt-2 font-mono font-bold text-xs uppercase tracking-widest text-surface-container-highest">
                <button 
                  className={`hover:text-brand-red transition-colors px-2 py-1 ${activeLang === 'RU' ? 'text-on-surface border-b-2 border-brand-red' : 'text-secondary-text'}`}
                  onClick={() => { setActiveLang('RU'); closeMenu(); }}
                >
                  RU
                </button>
                <button 
                  className={`hover:text-brand-red transition-colors px-2 py-1 ${activeLang === 'KZ' ? 'text-on-surface border-b-2 border-brand-red' : 'text-secondary-text'}`}
                  onClick={() => { setActiveLang('KZ'); closeMenu(); }}
                >
                  KZ
                </button>
                <button 
                  className={`hover:text-brand-red transition-colors px-2 py-1 ${activeLang === 'EN' ? 'text-on-surface border-b-2 border-brand-red' : 'text-secondary-text'}`}
                  onClick={() => { setActiveLang('EN'); closeMenu(); }}
                >
                  EN
                </button>
              </div>

              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenCalculator();
                }}
                className="w-full mt-4 bg-brand-red text-white py-3 px-4 rounded font-display font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 hover:bg-brand-red-hover transition-colors shadow-sm"
              >
                <PhoneCall className="w-4 h-4" />
                {t('contact_btn_long')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
