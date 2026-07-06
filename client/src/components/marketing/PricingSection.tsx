import { useState } from 'react';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Badge from '@/components/shared/Badge';
import Button from '@/components/shared/Button';
import SectionLabel from '@/components/shared/SectionLabel';
import { PRICING_TIERS } from '@/constants/pricing';
import type { PricingTier } from '@/types';

type BillingCycle = 'monthly' | 'annual';

function getDisplayPrice(tier: PricingTier, billing: BillingCycle) {
  if (typeof tier.price !== 'number') {
    return tier.price;
  }

  return billing === 'annual' ? Math.round(tier.price * 0.8) : tier.price;
}

function formatIndianPrice(price: number) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(price);
}

function BillingToggle({
  billing,
  onChange,
}: {
  billing: BillingCycle;
  onChange: (billing: BillingCycle) => void;
}) {
  return (
    <div className="mt-8 flex flex-wrap items-center">
      {(['monthly', 'annual'] as BillingCycle[]).map((cycle) => {
        const active = billing === cycle;

        return (
          <button
            key={cycle}
            type="button"
            onClick={() => onChange(cycle)}
            className={[
              'border px-6 py-3 font-mono text-xs uppercase tracking-widest transition-colors duration-200',
              active
                ? 'border-text-primary bg-text-primary text-background'
                : 'border-border bg-surface text-text-muted hover:text-text-primary',
              cycle === 'annual' ? '-ml-px' : '',
            ].join(' ')}
          >
            {cycle}
          </button>
        );
      })}
      {billing === 'annual' ? (
        <Badge variant="orange" className="ml-2">
          + Save 20%
        </Badge>
      ) : null}
    </div>
  );
}

function PriceDisplay({ tier, billing }: { tier: PricingTier; billing: BillingCycle }) {
  const displayPrice = getDisplayPrice(tier, billing);

  if (typeof displayPrice === 'number') {
    return (
      <div className="font-display text-6xl font-extrabold uppercase leading-none">
        <span>₹</span>
        <span>{formatIndianPrice(displayPrice)}</span>
        <span className="ml-2 align-middle font-mono text-xs uppercase tracking-widest">/MO</span>
      </div>
    );
  }

  return (
    <div className="font-display text-6xl font-extrabold uppercase leading-none">
      {displayPrice}
    </div>
  );
}

function PricingCard({
  tier,
  index,
  billing,
}: {
  tier: PricingTier;
  index: number;
  billing: BillingCycle;
}) {
  const highlighted = Boolean(tier.highlighted);
  const bottomNote =
    tier.name === 'Scale'
      ? 'Volume pricing in INR'
      : tier.name === 'Growth'
        ? 'No credit card required'
        : 'Free while within plan limits';

  return (
    <RevealWrapper delay={index * 0.08} direction="up" className="h-full">
      <article
        className={[
          'relative flex h-full flex-col border-b border-r border-border bg-surface',
          highlighted ? 'z-10' : '',
        ].join(' ')}
      >
        {highlighted ? (
          <Badge variant="orange" className="absolute right-6 top-6">
            Most Popular
          </Badge>
        ) : null}

        <div
          className={[
            'border-b border-border p-8',
            highlighted ? 'border-[#2a2a2a] bg-dark-panel' : '',
          ].join(' ')}
        >
          <div
            className={[
              'mb-4 font-mono text-xs uppercase tracking-widest',
              highlighted ? 'text-white/50' : 'text-text-muted',
            ].join(' ')}
          >
            {tier.name}
          </div>
          <div className={highlighted ? 'text-white' : 'text-text-primary'}>
            <PriceDisplay tier={tier} billing={billing} />
          </div>
          <p className={['mt-3 text-sm', highlighted ? 'text-white/60' : 'text-text-muted'].join(' ')}>
            {tier.description}
          </p>
        </div>

        <div className={['p-8', highlighted ? 'bg-dark-panel' : ''].join(' ')}>
          {tier.features.map((feature) => (
            <div key={feature.text} className="flex items-start gap-3 border-b border-border py-2">
              <span
                className={[
                  'font-mono text-sm',
                  feature.included ? 'text-accent' : highlighted ? 'text-white/20' : 'text-border',
                ].join(' ')}
                aria-hidden="true"
              >
                &mdash;
              </span>
              <span
                className={[
                  'text-sm',
                  feature.included
                    ? highlighted
                      ? 'text-white'
                      : 'text-text-primary'
                    : highlighted
                      ? 'text-white/30 line-through'
                      : 'text-text-muted line-through',
                ].join(' ')}
              >
                {feature.text}
              </span>
            </div>
          ))}
        </div>

        <div
          className={[
            'mt-auto p-8',
            highlighted ? 'border-t border-[#2a2a2a] bg-dark-panel' : '',
          ].join(' ')}
        >
          <Button
            variant={highlighted ? 'primary' : 'outline'}
            className={[
              'w-full',
              highlighted ? '' : 'bg-surface',
              highlighted ? '' : 'hover:bg-text-primary hover:text-background',
            ].join(' ')}
          >
            {tier.cta}
          </Button>
          <p className={['mt-3 text-center text-xs', highlighted ? 'text-white/40' : 'text-text-muted'].join(' ')}>
            {bottomNote}
          </p>
        </div>
      </article>
    </RevealWrapper>
  );
}

function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>('monthly');

  return (
    <section id="pricing" className="border-t border-border bg-background px-8 py-24 lg:px-16 xl:px-24">
      <div>
        <SectionLabel number="05" text="PRICING" />
        <h2 className="font-display text-6xl font-extrabold uppercase leading-none lg:text-7xl">
          <span className="text-text-primary">Simple</span>
          <span className="text-text-secondary">
            {' '}
            Pricing<span className="text-accent">.</span>
          </span>
        </h2>
        <p className="mt-4 text-sm text-text-muted">
          Transparent INR pricing for every stage of your API monitoring journey.
        </p>
        <BillingToggle billing={billing} onChange={setBilling} />
      </div>

      <div className="mt-12 grid border-l border-t border-border md:grid-cols-3">
        {PRICING_TIERS.map((tier, index) => (
          <PricingCard key={tier.name} tier={tier} index={index} billing={billing} />
        ))}
      </div>
    </section>
  );
}

export default PricingSection;
