import { LucideIcon } from "lucide-react";

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
  subItems?: string[];
}

export interface ProblemItem {
  id: number;
  text: string;
}

export enum SectionId {
  HERO = 'hero',
  PROBLEM = 'problem',
  FEATURES = 'features',
  BIOSIGNAL = 'biosignal',
  WAITLIST = 'waitlist',
}