/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { IMAGES } from '../data';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-inverse-surface border-t-2 border-brand-red text-white py-12">
      <div className="px-4 md:px-margin-desktop max-w-max-width mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-8 mt-4">
          
          {/* Brand Info */}
          <div className="text-center md:text-left space-y-4">
            <Link to="/" className="block focus:outline-none">
              <img 
                alt={t('brand_name')} 
                className="h-10 w-auto brightness-0 invert opacity-100 mx-auto md:mx-0 transition-opacity hover:opacity-90" 
                src={IMAGES.logo}
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="font-sans text-xs sm:text-sm max-w-xs text-surface-container-highest">
              {t('footer_desc')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 font-sans">
            <Link 
              className="text-[10px] sm:text-xs text-surface-container-highest hover:text-brand-red-light transition-colors font-semibold uppercase tracking-wider focus:outline-none" 
              to="/"
            >
              {t('footer_privacy')}
            </Link>
            <Link 
              className="text-[10px] sm:text-xs text-surface-container-highest hover:text-brand-red-light transition-colors font-semibold uppercase tracking-wider focus:outline-none" 
              to="/"
            >
              {t('footer_terms')}
            </Link>
            <Link 
              className="text-[10px] sm:text-xs text-surface-container-highest hover:text-brand-red-light transition-colors font-semibold uppercase tracking-wider focus:outline-none" 
              to="/"
            >
              {t('footer_sitemap')}
            </Link>
          </div>

          {/* Intellectual property and compliance copyright description */}
          <div className="text-center md:text-right space-y-1 font-mono text-[10px] text-surface-container-highest max-w-xs leading-relaxed">
            <p>{t('footer_copyright').replace('{year}', currentYear.toString())}</p>
            <p className="text-secondary-text">{t('footer_rights')}</p>
          </div>

        </div>
      </div>
    </footer>
  );
}
