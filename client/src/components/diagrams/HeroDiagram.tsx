import { motion, useReducedMotion } from 'framer-motion';

type IconName = 'zap' | 'queue' | 'cpu' | 'database';

interface PipelineStage {
  number: string;
  role: string;
  title: string;
  detail: string;
  metric: string;
  icon: IconName;
  x: number;
  y: number;
}

const stages: PipelineStage[] = [
  {
    number: '01',
    role: 'INGEST',
    title: 'Express API',
    detail: 'Non-blocking dispatch',
    metric: '< 2MS OVERHEAD',
    icon: 'zap',
    x: 25,
    y: 31,
  },
  {
    number: '02',
    role: 'BROKER',
    title: 'RabbitMQ',
    detail: 'Confirm channel',
    metric: 'CB: CLOSED',
    icon: 'queue',
    x: 75,
    y: 31,
  },
  {
    number: '03',
    role: 'WORKER',
    title: 'Event Consumer',
    detail: 'Zod validated',
    metric: 'PREFETCH: 10',
    icon: 'cpu',
    x: 75,
    y: 65,
  },
  {
    number: '04',
    role: 'STORAGE',
    title: 'Mongo + PG',
    detail: 'Raw + aggregated',
    metric: 'TTL: 30 DAYS',
    icon: 'database',
    x: 25,
    y: 65,
  },
];

function NodeIcon({ name }: { name: IconName }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  if (name === 'zap') {
    return (
      <svg {...common}>
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
      </svg>
    );
  }

  if (name === 'queue') {
    return (
      <svg {...common}>
        <path d="M6 6h12v4H6zM6 14h12v4H6zM9 10v4M15 10v4" />
      </svg>
    );
  }

  if (name === 'cpu') {
    return (
      <svg {...common}>
        <rect x="7" y="7" width="10" height="10" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </svg>
  );
}

function FlowPacket({ delay, reduceMotion }: { delay: number; reduceMotion: boolean }) {
  if (reduceMotion) {
    return <circle cx="50" cy="31" r="0.9" className="fill-accent" />;
  }

  return (
    <motion.circle
      r="0.9"
      className="fill-accent"
      initial={{ cx: 25, cy: 31, opacity: 0 }}
      animate={{
        cx: [25, 75, 75, 25],
        cy: [31, 31, 65, 65],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 5,
        delay,
        repeat: Infinity,
        ease: 'linear',
        times: [0, 0.4, 0.65, 1],
      }}
    />
  );
}

function HeroDiagram() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <figure className="pointer-events-none relative aspect-[4/3] min-w-0 w-full max-w-[660px] overflow-hidden border border-border-strong bg-surface-alt">
      <figcaption className="sr-only">
        Live APIScope event pipeline from API ingestion through RabbitMQ and event processing to
        MongoDB and PostgreSQL storage.
      </figcaption>

      <div className="absolute inset-x-0 top-0 flex h-[12%] min-w-0 items-center justify-between gap-2 border-b border-border bg-surface px-2.5 lg:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <motion.span
            className="h-1.5 w-1.5 bg-accent"
            animate={reduceMotion ? undefined : { opacity: [1, 0.35, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="truncate font-mono text-[8px] uppercase tracking-[0.14em] text-text-primary lg:text-[9px] lg:tracking-[0.18em]">
            Live Event Pipeline
          </span>
        </div>
        <span className="shrink-0 font-mono text-[7px] uppercase tracking-wide text-accent lg:text-[8px] lg:tracking-widest">
          System: Operational
        </span>
      </div>

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="hero-console-grid" width="5" height="5" patternUnits="userSpaceOnUse">
            <path
              d="M 5 0 L 0 0 0 5"
              fill="none"
              className="stroke-border"
              strokeWidth="0.12"
            />
          </pattern>
        </defs>
        <rect x="0" y="12" width="100" height="76" fill="url(#hero-console-grid)" />

        <path
          d="M25 31 H75 V65 H25"
          fill="none"
          className="stroke-border-strong"
          strokeWidth="0.35"
          strokeDasharray="1.2 1.2"
          vectorEffect="non-scaling-stroke"
        />

        <path d="m48 29 2 2-2 2" fill="none" className="stroke-accent" strokeWidth="0.4" />
        <path d="m73 46 2 2-2 2" fill="none" className="stroke-accent" strokeWidth="0.4" />
        <path d="m52 63-2 2 2 2" fill="none" className="stroke-accent" strokeWidth="0.4" />

        <FlowPacket delay={0} reduceMotion={reduceMotion} />
        <FlowPacket delay={2.5} reduceMotion={reduceMotion} />
      </svg>

      {stages.map((stage, index) => (
        <motion.div
          key={stage.role}
          className="absolute w-[36%] -translate-x-1/2 -translate-y-1/2 border border-border-strong bg-surface lg:w-[38%]"
          style={{ left: `${stage.x}%`, top: `${stage.y}%` }}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: index * 0.1, ease: 'easeOut' }}
        >
          <div className="flex min-w-0 items-center justify-between gap-1 border-b border-border px-1.5 py-1.5 lg:px-2.5">
            <span className="truncate font-mono text-[6px] uppercase tracking-wide text-text-muted lg:text-[7px] lg:tracking-widest">
              {stage.number} // {stage.role}
            </span>
            <span className="h-1 w-1 shrink-0 bg-accent" />
          </div>

          <div className="flex min-w-0 items-center gap-1.5 px-1.5 py-2 lg:gap-2.5 lg:px-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center border border-border text-accent lg:h-8 lg:w-8">
              <NodeIcon name={stage.icon} />
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-bold uppercase leading-none text-text-primary">
                {stage.title}
              </div>
              <div className="mt-1 truncate font-mono text-[7px] uppercase tracking-wide text-text-muted">
                {stage.detail}
              </div>
            </div>
          </div>

          <div className="truncate border-t border-border bg-background px-1.5 py-1 font-mono text-[6px] uppercase tracking-wide text-text-secondary lg:px-2.5 lg:text-[7px] lg:tracking-widest">
            {stage.metric}
          </div>
        </motion.div>
      ))}

      <div className="absolute inset-x-0 bottom-0 grid h-[12%] min-w-0 grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,0.8fr)] border-t border-border bg-dark-panel">
        <div className="flex min-w-0 items-center border-r border-[#2a2a2a] px-1.5 lg:px-3">
          <div className="min-w-0">
            <span className="block font-mono text-[6px] uppercase tracking-widest text-[#666]">
              Latest Event
            </span>
            <span className="block truncate font-mono text-[7px] uppercase tracking-wide text-dark-panel-text lg:text-[8px]">
              POST /api/hit
            </span>
          </div>
        </div>
        <div className="flex min-w-0 items-center border-r border-[#2a2a2a] px-1.5 lg:px-3">
          <div className="min-w-0">
            <span className="block font-mono text-[6px] uppercase tracking-widest text-[#666]">
              Service
            </span>
            <span className="block truncate font-mono text-[7px] uppercase text-dark-panel-text lg:text-[8px]">
              Gateway
            </span>
          </div>
        </div>
        <div className="flex min-w-0 items-center border-r border-[#2a2a2a] px-1.5 lg:px-3">
          <div className="min-w-0">
            <span className="block font-mono text-[6px] uppercase tracking-widest text-[#666]">
              Status
            </span>
            <span className="block truncate font-mono text-[7px] text-accent lg:text-[8px]">
              202
            </span>
          </div>
        </div>
        <div className="flex min-w-0 items-center px-1.5 lg:px-3">
          <div className="min-w-0">
            <span className="block font-mono text-[6px] uppercase tracking-widest text-[#666]">
              Latency
            </span>
            <span className="block truncate font-mono text-[7px] text-dark-panel-text lg:text-[8px]">
              84MS
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}

export default HeroDiagram;
