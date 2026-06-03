/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Advantage {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Solution {
  id: string;
  icon: string;
  title: string;
  description: string;
  details: string[];
}

export interface CompetencyItem {
  title: string;
  description: string;
}

export interface Competency {
  id: string;
  icon: string;
  title: string;
  items: CompetencyItem[];
}

export interface CustomerSector {
  id: string;
  icon: string; // fallback icon name
  title: string;
  description: string;
  cases: {
    projectTitle: string;
    projectDesc: string;
    results: string[];
  }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  expertIn: string;
}

export interface ContactFormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
  selectedSolution?: string;
  scale?: string;
}
