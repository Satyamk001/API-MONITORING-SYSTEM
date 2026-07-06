import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Section from '@/components/shared/Section';
import SectionLabel from '@/components/shared/SectionLabel';
import { FEATURES } from '@/constants/features';
import type { FeatureCard } from '@/types';

interface MetricSnapshot {
  requestRate: number;
  latency: number;
  accepted: number;
  dispatched: number;
  queueDepth: number;
  ackRate: number;
  retries: number;
  processingRate: number;
  validationRate: number;
  prefetchUse: number;
  mongoWrites: number;
  postgresWrites: number;
  successRate: number;
  p95: number;
}

const DESKTOP_POINTS = [
  [72, 92],
  [206, 92],
  [340, 92],
  [474, 92],
  [608, 92],
  [742, 92],
] as const;

const MOBILE_POINTS = [
  [120, 54],
  [120, 142],
  [120, 230],
  [120, 318],
  [120, 406],
  [120, 494],
] as const;

function createSnapshot(loop: number): MetricSnapshot {
  const wave = (offset: number, range: number) => (loop * 17 + offset * 13) % range;
  return {
    requestRate: 1180 + wave(1, 190),
    latency: 72 + wave(2, 35),
    accepted: 99.4 + wave(3, 5) / 10,
    dispatched: 12840 + loop * 137,
    queueDepth: 18 + wave(4, 42),
    ackRate: 99.7 + wave(5, 3) / 10,
    retries: wave(6, 4),
    processingRate: 1120 + wave(7, 180),
    validationRate: 99.5 + wave(8, 5) / 10,
    prefetchUse: 60 + wave(9, 35),
    mongoWrites: 12600 + loop * 131,
    postgresWrites: 4230 + loop * 47,
    successRate: 99.35 + wave(10, 6) / 10,
    p95: 164 + wave(11, 45),
  };
}

function PipelineIcon({ type }: { type: FeatureCard['metricType'] }) {
  if (type === 'capture') {
    return <path d="M-10 0h7l4-9 7 18 4-9h8" />;
  }
  if (type === 'producer') {
    return <path d="M-12-8h24v16h-24zM-6-3h12M-6 2h8" />;
  }
  if (type === 'queue') {
    return <path d="M-13-10h26v7h-26zM-13 3h26v7h-26zM-7-3v6M7-3v6" />;
  }
  if (type === 'consumer') {
    return <path d="M-9-9h18v18h-18zM-5-14v5M5-14v5M-5 9v5M5 9v5M9-5h5M9 5h5M-14-5h5M-14 5h5" />;
  }
  if (type === 'storage') {
    return <path d="M-12-8c0-4 24-4 24 0v16c0 4-24 4-24 0zM-12-8c0 4 24 4 24 0M-12 0c0 4 24 4 24 0" />;
  }
  return <path d="M-12 10v-9M-4 10v-18M4 10v-13M12 10v-24" />;
}

function PipelineNode({
  feature,
  x,
  y,
  active,
  selected,
  onSelect,
}: {
  feature: FeatureCard;
  x: number;
  y: number;
  active: boolean;
  selected: boolean;
  onSelect: () => void;
}) {
  const handleKeyDown = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <g
      transform={`translate(${x} ${y})`}
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${feature.role} metrics`}
      aria-pressed={selected}
      onClick={onSelect}
      onFocus={onSelect}
      onKeyDown={handleKeyDown}
      className="cursor-pointer outline-none"
    >
      <rect
        x="-48"
        y="-34"
        width="96"
        height="68"
        className={selected ? 'fill-accent stroke-accent' : 'fill-surface stroke-border-strong'}
        strokeWidth={selected ? 2 : 1}
      />
      <rect
        x="-48"
        y="-34"
        width="96"
        height="13"
        className={selected ? 'fill-accent stroke-white/40' : 'fill-background stroke-border'}
      />
      <text
        x="-40"
        y="-25"
        className={selected ? 'fill-white font-mono text-[6px]' : 'fill-text-muted font-mono text-[6px]'}
      >
        {feature.number} // {feature.role}
      </text>
      <g
        transform="translate(0 4)"
        fill="none"
        className={selected ? 'stroke-white' : 'stroke-accent'}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <PipelineIcon type={feature.metricType} />
      </g>
      <text
        x="0"
        y="27"
        textAnchor="middle"
        className={selected ? 'fill-white font-mono text-[6px]' : 'fill-text-primary font-mono text-[6px]'}
      >
        {active ? feature.status : feature.shortLabel}
      </text>
      {active ? <rect x="39" y="-29" width="4" height="4" className={selected ? 'fill-white' : 'fill-accent'} /> : null}
    </g>
  );
}

function Pipeline({
  vertical,
  activeIndex,
  selectedId,
  onSelect,
  reduceMotion,
}: {
  vertical: boolean;
  activeIndex: number;
  selectedId: string;
  onSelect: (id: string) => void;
  reduceMotion: boolean;
}) {
  const points = vertical ? MOBILE_POINTS : DESKTOP_POINTS;
  const path = vertical ? 'M120 54V494' : 'M72 92H742';
  const packetValues = vertical
    ? { cx: points.map(([x]) => x), cy: points.map(([, y]) => y) }
    : { cx: points.map(([x]) => x), cy: points.map(([, y]) => y) };

  return (
    <svg
      viewBox={vertical ? '0 0 240 548' : '0 0 814 184'}
      className="h-full w-full"
      aria-label="Interactive APIScope API event processing pipeline"
    >
      <path d={path} fill="none" className="stroke-border-strong" strokeWidth="1.5" strokeDasharray="5 6" />
      {points.slice(0, -1).map(([x, y], index) => {
        const [nextX, nextY] = points[index + 1];
        const markerX = (x + nextX) / 2;
        const markerY = (y + nextY) / 2;
        return (
          <path
            key={`${x}-${y}`}
            d={
              vertical
                ? `m${markerX - 3} ${markerY - 3} 3 3 3-3`
                : `m${markerX - 3} ${markerY - 3} 3 3-3 3`
            }
            fill="none"
            className="stroke-accent"
            strokeWidth="1.5"
          />
        );
      })}

      {!reduceMotion ? (
        <motion.circle
          r="5"
          className="fill-accent"
          animate={packetValues}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'linear',
            times: [0, 0.2, 0.4, 0.6, 0.8, 1],
          }}
        />
      ) : (
        <circle cx={points[activeIndex][0]} cy={points[activeIndex][1]} r="5" className="fill-accent" />
      )}

      {FEATURES.map((feature, index) => (
        <PipelineNode
          key={feature.id}
          feature={feature}
          x={points[index][0]}
          y={points[index][1]}
          active={index === activeIndex}
          selected={feature.id === selectedId}
          onSelect={() => onSelect(feature.id)}
        />
      ))}
    </svg>
  );
}

function Sparkline({ values }: { values: number[] }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 220;
      const y = 70 - ((value - min) / Math.max(max - min, 1)) * 54;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 220 76" className="h-20 w-full" aria-hidden="true">
      <path d="M0 70H220M0 43H220M0 16H220" className="stroke-border" strokeWidth="1" />
      <polyline points={points} fill="none" className="stroke-accent" strokeWidth="2" />
      <circle cx="220" cy={points.split(' ').at(-1)?.split(',')[1]} r="3" className="fill-accent" />
    </svg>
  );
}

function PercentBar({ value }: { value: number }) {
  return (
    <div className="mt-5 h-3 border border-border-strong bg-background">
      <motion.div
        className="h-full bg-accent"
        initial={false}
        animate={{ width: `${Math.min(value, 100)}%` }}
        transition={{ duration: 0.35 }}
      />
    </div>
  );
}

function BarChart({ values }: { values: number[] }) {
  const max = Math.max(...values);
  return (
    <div className="mt-4 flex h-20 items-end gap-2 border-b border-border-strong">
      {values.map((value, index) => (
        <motion.div
          key={index}
          className="flex-1 bg-accent"
          initial={false}
          animate={{ height: `${(value / max) * 100}%` }}
          transition={{ duration: 0.3, delay: index * 0.03 }}
        />
      ))}
    </div>
  );
}

function MetricCard({
  label,
  value,
  suffix,
  children,
}: {
  label: string;
  value: string | number;
  suffix?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="min-w-0 border-b border-r border-border bg-surface p-5">
      <div className="font-mono text-[9px] uppercase tracking-widest text-text-muted">{label}</div>
      <div className="mt-2 truncate font-display text-4xl font-extrabold uppercase text-text-primary">
        {value}<span className="text-xl text-accent">{suffix}</span>
      </div>
      {children}
    </div>
  );
}

function MetricDashboard({
  feature,
  snapshot,
  loop,
}: {
  feature: FeatureCard;
  snapshot: MetricSnapshot;
  loop: number;
}) {
  const history = useMemo(
    () => Array.from({ length: 12 }, (_, index) => 50 + ((loop * 11 + index * 17 + feature.number.charCodeAt(1)) % 46)),
    [feature.number, loop],
  );

  if (feature.metricType === 'capture') {
    return (
      <>
        <MetricCard label="Requests / Min" value={snapshot.requestRate}><Sparkline values={history} /></MetricCard>
        <MetricCard label="Current Latency" value={snapshot.latency} suffix="MS"><BarChart values={[42, 58, 47, 76, 64, 84]} /></MetricCard>
        <MetricCard label="Method Mix" value="64" suffix="% POST"><PercentBar value={64} /></MetricCard>
      </>
    );
  }
  if (feature.metricType === 'producer') {
    return (
      <>
        <MetricCard label="Ingest Overhead" value="< 2" suffix="MS"><Sparkline values={history.map((v) => 100 - v / 2)} /></MetricCard>
        <MetricCard label="Accepted" value={snapshot.accepted.toFixed(1)} suffix="%"><PercentBar value={snapshot.accepted} /></MetricCard>
        <MetricCard label="Events Dispatched" value={snapshot.dispatched.toLocaleString()}><BarChart values={history.slice(6)} /></MetricCard>
      </>
    );
  }
  if (feature.metricType === 'queue') {
    return (
      <>
        <MetricCard label="Queue Depth" value={snapshot.queueDepth}><BarChart values={history.slice(4)} /></MetricCard>
        <MetricCard label="Publish ACK" value={snapshot.ackRate.toFixed(1)} suffix="%"><PercentBar value={snapshot.ackRate} /></MetricCard>
        <MetricCard label="Retry Count" value={snapshot.retries}><Sparkline values={history.map((v) => v % 8)} /></MetricCard>
      </>
    );
  }
  if (feature.metricType === 'consumer') {
    return (
      <>
        <MetricCard label="Events / Min" value={snapshot.processingRate}><Sparkline values={history} /></MetricCard>
        <MetricCard label="Schema Valid" value={snapshot.validationRate.toFixed(1)} suffix="%"><PercentBar value={snapshot.validationRate} /></MetricCard>
        <MetricCard label="Prefetch Use" value={snapshot.prefetchUse} suffix="%"><BarChart values={history.slice(5)} /></MetricCard>
      </>
    );
  }
  if (feature.metricType === 'storage') {
    return (
      <>
        <MetricCard label="Mongo Writes" value={snapshot.mongoWrites.toLocaleString()}><Sparkline values={history} /></MetricCard>
        <MetricCard label="Postgres Upserts" value={snapshot.postgresWrites.toLocaleString()}><BarChart values={history.slice(6)} /></MetricCard>
        <MetricCard label="Raw Retention" value="30" suffix="DAYS"><PercentBar value={72} /></MetricCard>
      </>
    );
  }
  return (
    <>
      <MetricCard label="Traffic Trend" value={snapshot.requestRate}><Sparkline values={history} /></MetricCard>
      <MetricCard label="Success Rate" value={snapshot.successRate.toFixed(2)} suffix="%"><PercentBar value={snapshot.successRate} /></MetricCard>
      <MetricCard label="P95 Latency" value={snapshot.p95} suffix="MS"><BarChart values={history.slice(6)} /></MetricCard>
    </>
  );
}

function FeaturesSection() {
  const reduceMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(FEATURES[0].id);
  const [loop, setLoop] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % FEATURES.length;
        if (next === 0) setLoop((value) => value + 1);
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const snapshot = useMemo(() => createSnapshot(loop), [loop]);
  const selectedFeature = FEATURES.find((feature) => feature.id === selectedId) ?? FEATURES[0];

  return (
    <Section id="features" className="border-t border-border bg-background">
      <div className="mb-12 max-w-[720px]">
        <RevealWrapper><SectionLabel number="02" text="CORE FEATURES" /></RevealWrapper>
        <div className="font-display text-5xl font-extrabold uppercase leading-[0.72] lg:text-6xl xl:text-7xl">
          <RevealWrapper delay={0.05}><h2 className="text-text-primary">Watch One API Hit</h2></RevealWrapper>
          <RevealWrapper delay={0.12}>
            <div className="text-text-secondary">Become Insight<span className="text-accent">.</span></div>
          </RevealWrapper>
        </div>
      </div>

      <RevealWrapper delay={0.1}>
        <div className="border border-border-strong bg-surface-alt">
          <div className="flex items-center justify-between gap-4 border-b border-border bg-surface px-5 py-3">
            <div className="font-mono text-[9px] uppercase tracking-widest text-text-primary">
              LIVE_EVENT // EVT_{String(loop + 1842).padStart(6, '0')}
            </div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-accent">
              {FEATURES[activeIndex].status}
            </div>
          </div>

          <div className="hidden min-h-[250px] p-6 md:block">
            <Pipeline
              vertical={false}
              activeIndex={activeIndex}
              selectedId={selectedId}
              onSelect={setSelectedId}
              reduceMotion={reduceMotion}
            />
          </div>
          <div className="h-[620px] p-4 md:hidden">
            <Pipeline
              vertical
              activeIndex={activeIndex}
              selectedId={selectedId}
              onSelect={setSelectedId}
              reduceMotion={reduceMotion}
            />
          </div>

          <div className="flex items-center justify-between border-y border-border bg-dark-panel px-5 py-3">
            <span className="font-mono text-[9px] uppercase tracking-widest text-dark-panel-text">
              {selectedFeature.number} // {selectedFeature.role} METRICS
            </span>
            <span className="font-mono text-[8px] uppercase tracking-widest text-accent">
              SELECT NODE TO INSPECT
            </span>
          </div>

          <div className="grid border-l border-t border-border sm:grid-cols-3">
            <MetricDashboard feature={selectedFeature} snapshot={snapshot} loop={loop} />
          </div>
        </div>
      </RevealWrapper>
    </Section>
  );
}

export default FeaturesSection;
