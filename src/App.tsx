/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ProjectCalculator from './components/ProjectCalculator';
import AiAssistant from './components/AiAssistant';

import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import SolutionsPage from './pages/SolutionsPage';
import CompetenciesPage from './pages/CompetenciesPage';
import CustomersPage from './pages/CustomersPage';
import TeamPage from './pages/TeamPage';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [activeCalculatorServiceId, setActiveCalculatorServiceId] = useState<string | undefined>(undefined);

  const handleOpenCalculator = (serviceId?: string) => {
    setActiveCalculatorServiceId(serviceId);
    setIsCalculatorOpen(true);
  };

  const handleCloseCalculator = () => {
    setIsCalculatorOpen(false);
    setActiveCalculatorServiceId(undefined);
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="bg-background font-sans text-on-surface selection:bg-brand-red selection:text-white overflow-x-hidden min-h-screen flex flex-col justify-between">
          <Header onOpenCalculator={handleOpenCalculator} />
          
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home onOpenCalculator={handleOpenCalculator} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/solutions" element={<SolutionsPage onOpenCalculator={handleOpenCalculator} />} />
              <Route path="/competencies" element={<CompetenciesPage />} />
              <Route path="/customers" element={<CustomersPage />} />
              <Route path="/team" element={<TeamPage onOpenCalculator={handleOpenCalculator} />} />
            </Routes>
          </main>

          <Footer />

          <ProjectCalculator 
            isOpen={isCalculatorOpen} 
            onClose={handleCloseCalculator} 
            initialServiceId={activeCalculatorServiceId}
          />
          <AiAssistant />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
