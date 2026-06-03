import React from 'react';
import Team from '../components/Team';

interface TeamPageProps {
  onOpenCalculator: (serviceId?: string) => void;
}

export default function TeamPage({ onOpenCalculator }: TeamPageProps) {
  return (
    <div className="min-h-[70vh] bg-surface-container-low pt-8">
      <Team onOpenCalculator={onOpenCalculator} />
    </div>
  );
}
