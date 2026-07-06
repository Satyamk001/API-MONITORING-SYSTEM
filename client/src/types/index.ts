export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureCard {
  id: string;
  number: string;
  role: string;
  shortLabel: string;
  status: string;
  metricType: 'capture' | 'producer' | 'queue' | 'consumer' | 'storage' | 'analytics';
}

export interface PricingTier {
  name: string;
  price: string | number;
  period?: string;
  description: string;
  features: { text: string; included: boolean }[];
  cta: string;
  highlighted?: boolean;
}

export interface LifecycleStep {
  id: string;
  role: string;
  title: string;
  description: string;
  panelLabel: string;
  statusLabels: {
    left: string;
    center: string;
    right: string;
  };
  diagramType: 'producer' | 'broker' | 'consumer' | 'database';
}

export interface IntegrationTab {
  id: string;
  label: string;
  sublabel: string;
  howItWorks: string;
  code: string;
  language: string;
}
