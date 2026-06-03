import React from 'react';
import Solutions from '../components/Solutions';

interface SolutionsPageProps {
  onOpenCalculator: (serviceId?: string) => void;
}

export default function SolutionsPage({ onOpenCalculator }: SolutionsPageProps) {
  return (
    <div className="min-h-[70vh] bg-surface-container-low pt-8">
      <Solutions onOpenCalculator={onOpenCalculator} />
    </div>
  );
}
