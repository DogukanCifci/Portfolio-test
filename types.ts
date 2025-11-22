import { LucideIcon } from 'lucide-react';

export type Language = 'tr' | 'en' | 'de' | 'ar';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TestimonialItem {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}