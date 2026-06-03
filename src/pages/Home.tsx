/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Solutions from '../components/Solutions';
import Competencies from '../components/Competencies';
import Customers from '../components/Customers';
import Team from '../components/Team';

interface HomeProps {
  onOpenCalculator: (serviceId?: string) => void;
}

export default function Home({ onOpenCalculator }: HomeProps) {
  return (
    <>
      <Hero onOpenCalculator={onOpenCalculator} />
      <About />
      <Solutions onOpenCalculator={onOpenCalculator} />
      <Competencies />
      <Customers />
      <Team onOpenCalculator={onOpenCalculator} />
    </>
  );
}
