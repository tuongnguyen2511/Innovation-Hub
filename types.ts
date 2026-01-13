import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color?: string;
}

export interface RoadmapStepProps {
  step: string;
  title: string;
  items: string[];
  agents: string[];
}
