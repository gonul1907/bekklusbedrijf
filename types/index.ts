export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
  date: string;
}

export type ProjectCategory =
  | 'Alle'
  | 'Badkamer'
  | 'Keuken'
  | 'Stucwerk'
  | 'Tegelwerk'
  | 'Renovatie';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Alle'>;
  image: string;
  description: string;
  location: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface WorkStep {
  step: number;
  title: string;
  description: string;
}

export interface Stat {
  value: number;
  label: string;
  suffix: string;
  prefix?: string;
}

export interface WhyItem {
  icon: string;
  title: string;
  description: string;
}
