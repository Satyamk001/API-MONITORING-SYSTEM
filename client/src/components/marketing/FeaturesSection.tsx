import type { ReactNode } from 'react';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Badge from '@/components/shared/Badge';
import Section from '@/components/shared/Section';
import SectionLabel from '@/components/shared/SectionLabel';
import { FEATURES } from '@/constants/features';
import type { FeatureCard as FeatureCardType } from '@/types';

type IconProps = {
  className?: string;
};

const iconBaseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const ICONS: Record<string, (props: IconProps) => ReactNode> = {
  activity: ({ className = '' }) => (
    <svg className={className} {...iconBaseProps}>
      <path d="M3 12h4l2.5-6 5 12 2.5-6h4" />
    </svg>
  ),
  layers: ({ className = '' }) => (
    <svg className={className} {...iconBaseProps}>
      <path d="m12 4 8 4-8 4-8-4 8-4Z" />
      <path d="m4 12 8 4 8-4" />
      <path d="m4 16 8 4 8-4" />
    </svg>
  ),
  database: ({ className = '' }) => (
    <svg className={className} {...iconBaseProps}>
      <ellipse cx="12" cy="5" rx="7" ry="3" />
      <path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5" />
      <path d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </svg>
  ),
  shield: ({ className = '' }) => (
    <svg className={className} {...iconBaseProps}>
      <path d="M12 21s7-3.5 7-9V5.5L12 3 5 5.5V12c0 5.5 7 9 7 9Z" />
    </svg>
  ),
  'bar-chart-2': ({ className = '' }) => (
    <svg className={className} {...iconBaseProps}>
      <path d="M5 20V10" />
      <path d="M12 20V4" />
      <path d="M19 20v-7" />
    </svg>
  ),
  'code-2': ({ className = '' }) => (
    <svg className={className} {...iconBaseProps}>
      <path d="m8 9-4 3 4 3" />
      <path d="m16 9 4 3-4 3" />
      <path d="m14 5-4 14" />
    </svg>
  ),
};

function ArrowIcon() {
  return (
    <svg
      className="h-3.5 w-3.5"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 10 10 4" />
      <path d="M5 4h5v5" />
    </svg>
  );
}

function FeatureCard({ feature, index }: { feature: FeatureCardType; index: number }) {
  const Icon = ICONS[feature.icon] ?? ICONS.activity;

  return (
    <RevealWrapper delay={index * 0.06}>
      <article className="group relative min-h-[240px] overflow-hidden border-b border-r border-border p-8 transition-colors duration-200 ease-out hover:bg-surface-alt">
        <div className="flex h-9 w-9 items-center justify-center border border-border bg-surface-alt text-text-muted">
          <Icon className="h-4 w-4" />
        </div>

        <div className="absolute right-6 top-6 text-text-muted transition-colors duration-200 ease-out group-hover:text-accent">
          <ArrowIcon />
        </div>

        <div className="pointer-events-none absolute bottom-12 right-6 text-border opacity-40 transition-opacity duration-200 ease-out group-hover:opacity-60">
          <Icon className="h-[120px] w-[120px]" />
        </div>

        <h3 className="mt-6 font-display text-xl font-extrabold uppercase text-text-primary">
          {feature.title}
        </h3>
        <p className="mt-2 max-w-[280px] font-sans text-sm leading-relaxed text-text-muted">
          {feature.description}
        </p>

        <div className="absolute bottom-6 left-8 flex gap-2">
          {feature.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-[10px]">
              {tag}
            </Badge>
          ))}
        </div>
      </article>
    </RevealWrapper>
  );
}

function FeaturesSection() {
  return (
    <Section id="features" className="border-t border-border bg-background">
      <div className="mb-16 max-w-[420px]">
        <RevealWrapper>
          <SectionLabel number="02" text="CORE FEATURES" />
        </RevealWrapper>

        <div className="font-display text-5xl font-extrabold uppercase leading-[0.7] lg:text-6xl xl:text-7xl">
          <RevealWrapper delay={0.05}>
            <h2 className="text-text-primary">Everything</h2>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <div className="text-text-primary">You Need</div>
          </RevealWrapper>
          <RevealWrapper delay={0.15}>
            <div className="text-text-secondary">To Manage</div>
          </RevealWrapper>
          <RevealWrapper delay={0.2}>
            <div className="text-text-secondary">
              Your APIs<span className="text-accent">.</span>
            </div>
          </RevealWrapper>
        </div>
      </div>

      <div className="grid border-l border-t border-border md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, index) => (
          <FeatureCard key={feature.title} feature={feature} index={index} />
        ))}
      </div>
    </Section>
  );
}

export default FeaturesSection;
