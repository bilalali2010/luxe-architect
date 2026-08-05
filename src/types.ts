export type CategoryType = 'All' | 'AI & Autonomous' | 'Quantum & Compute' | 'Energy & Bio' | 'Space & Next-Gen';

export interface PortfolioItem {
  id: string;
  name: string;
  category: CategoryType;
  stage: 'Pre-Seed' | 'Seed' | 'Series A' | 'Series B' | 'Growth';
  year: string;
  valuation: string;
  description: string;
  longDescription: string;
  image: string;
  founder: string;
  founderTitle: string;
  location: string;
  stats: { label: string; value: string }[];
  keyHighlights: string[];
  pitch: string;
  tags: string[];
  website: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  focus: string[];
  quote: string;
  linkedin: string;
  email: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: 'Deep Tech' | 'Venture Building' | 'Market Reports' | 'Macro Economics';
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
  tags: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  company: string;
  growthMetric: string;
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  keyActivities: string[];
  deliverables: string[];
  timeline: string;
}

export interface ServiceCapability {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  metric: { value: string; label: string };
}

export interface FAQItem {
  id: string;
  category: 'Investment' | 'Venture Building' | 'Advisory' | 'General';
  question: string;
  answer: string;
}

export interface StrategyTier {
  id: string;
  name: string;
  allocation: string;
  checkSize: string;
  horizon: string;
  targetReturns: string;
  description: string;
  focusAreas: string[];
}

export interface OfficeLocation {
  city: string;
  country: string;
  address: string;
  timeZone: string;
  coordinates: string;
  phone: string;
  email: string;
}
