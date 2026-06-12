import { AnimatePresence, motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import SectionLabel from '@/components/shared/SectionLabel';
import { LIFECYCLE_STEPS } from '@/constants/lifecycle';
import type { LifecycleStep } from '@/types';

type DiagramProps = {
  step: LifecycleStep;
};

function ProducerIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="7" r="4" />
      <path d="M5 21a7 7 0 0 1 14 0" />
    </svg>
  );
}

function HexagonIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7.5 3.5h9L21 12l-4.5 8.5h-9L3 12l4.5-8.5Z" />
      <path d="M9 12h6" />
    </svg>
  );
}

function QueueIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 6h12v4H6z" />
      <path d="M6 14h12v4H6z" />
      <path d="M9 10v4M15 10v4" />
    </svg>
  );
}

function WorkerIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="7" y="7" width="10" height="10" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
    </svg>
  );
}

function DatabaseIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="5" rx="7" ry="3" />
      <path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5" />
      <path d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </svg>
  );
}

function StepIcon({ type }: { type: LifecycleStep['diagramType'] }) {
  const iconMap: Record<LifecycleStep['diagramType'], ReactNode> = {
    producer: <ProducerIcon />,
    broker: <QueueIcon />,
    consumer: <WorkerIcon />,
    database: <DatabaseIcon />,
  };

  return <span className="flex h-8 w-8 items-center justify-center bg-accent text-white">{iconMap[type]}</span>;
}

function DiagramNode({
  x,
  y,
  children,
  label,
}: {
  x: number;
  y: number;
  children: ReactNode;
  label: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-18" y="-18" width="36" height="36" fill="#f7f4f0" stroke="#c8c4be" />
      <g className="text-text-muted">{children}</g>
      <text
        x="0"
        y="32"
        textAnchor="middle"
        className="fill-text-muted font-mono text-[5px] uppercase tracking-widest"
      >
        {label}
      </text>
    </g>
  );
}

function ProducerDiagram() {
  return (
    <svg viewBox="0 0 520 170" className="h-full min-h-[160px] w-full" aria-hidden="true">
      <defs>
        <path id="producer-flow" d="M130 85H390" />
      </defs>
      <line x1="130" y1="85" x2="390" y2="85" stroke="#c8c4be" strokeDasharray="4 6" />
      <circle cx="260" cy="85" r="7" fill="#e84a2d" />
      <circle r="4" fill="#e84a2d">
        <animateMotion dur="1.6s" repeatCount="indefinite" path="M130 85H390" />
      </circle>
      <DiagramNode x={90} y={85} label="REQUEST">
        <foreignObject x="-8" y="-8" width="16" height="16">
          <ProducerIcon className="h-4 w-4" />
        </foreignObject>
      </DiagramNode>
      <DiagramNode x={430} y={85} label="EVENT">
        <foreignObject x="-8" y="-8" width="16" height="16">
          <HexagonIcon className="h-4 w-4" />
        </foreignObject>
      </DiagramNode>
    </svg>
  );
}

function BrokerDiagram() {
  return (
    <svg viewBox="0 0 520 170" className="h-full min-h-[160px] w-full" aria-hidden="true">
      <line x1="120" y1="85" x2="230" y2="85" stroke="#c8c4be" strokeDasharray="4 6" />
      <line x1="305" y1="85" x2="405" y2="85" stroke="#c8c4be" strokeDasharray="4 6" />
      {[0, 1, 2].map((index) => (
        <circle key={index} r="4" fill="#e84a2d">
          <animateMotion
            dur="1.8s"
            repeatCount="indefinite"
            begin={`${index * 0.35}s`}
            path="M120 85H260"
          />
        </circle>
      ))}
      <DiagramNode x={80} y={85} label="BROKER">
        <foreignObject x="-8" y="-8" width="16" height="16">
          <HexagonIcon className="h-4 w-4" />
        </foreignObject>
      </DiagramNode>
      <g transform="translate(265 85)">
        <rect x="-28" y="-28" width="56" height="16" fill="#ffffff" stroke="#c8c4be" />
        <rect x="-28" y="-8" width="56" height="16" fill="#ffffff" stroke="#c8c4be" />
        <rect x="-28" y="12" width="56" height="16" fill="#ffffff" stroke="#c8c4be" />
        <text
          x="0"
          y="44"
          textAnchor="middle"
          className="fill-text-muted font-mono text-[5px] uppercase tracking-widest"
        >
          QUEUE
        </text>
      </g>
      <DiagramNode x={445} y={85} label="CONSUMER">
        <foreignObject x="-8" y="-8" width="16" height="16">
          <WorkerIcon className="h-4 w-4" />
        </foreignObject>
      </DiagramNode>
    </svg>
  );
}

function ConsumerDiagram() {
  return (
    <svg viewBox="0 0 520 170" className="h-full min-h-[160px] w-full" aria-hidden="true">
      <path d="M120 85H245" stroke="#c8c4be" strokeDasharray="4 6" />
      <path d="M300 85C350 85 350 50 405 50" stroke="#c8c4be" strokeDasharray="4 6" fill="none" />
      <path d="M300 85C350 85 350 120 405 120" stroke="#c8c4be" strokeDasharray="4 6" fill="none" />
      <path d="M272 105V136" stroke="#e84a2d" strokeWidth="1.5" />
      <circle r="4" fill="#e84a2d">
        <animateMotion dur="1.7s" repeatCount="indefinite" path="M120 85H245" />
      </circle>
      <circle r="4" fill="#e84a2d">
        <animateMotion dur="2s" repeatCount="indefinite" path="M300 85C350 85 350 50 405 50" />
      </circle>
      <circle r="4" fill="#e84a2d">
        <animateMotion dur="2s" repeatCount="indefinite" begin="0.4s" path="M300 85C350 85 350 120 405 120" />
      </circle>
      <DiagramNode x={80} y={85} label="QUEUE">
        <foreignObject x="-8" y="-8" width="16" height="16">
          <QueueIcon className="h-4 w-4" />
        </foreignObject>
      </DiagramNode>
      <DiagramNode x={272} y={85} label="WORKER">
        <foreignObject x="-8" y="-8" width="16" height="16">
          <WorkerIcon className="h-4 w-4" />
        </foreignObject>
      </DiagramNode>
      <DiagramNode x={445} y={50} label="MONGO">
        <foreignObject x="-8" y="-8" width="16" height="16">
          <DatabaseIcon className="h-4 w-4" />
        </foreignObject>
      </DiagramNode>
      <DiagramNode x={445} y={120} label="POSTGRES">
        <foreignObject x="-8" y="-8" width="16" height="16">
          <DatabaseIcon className="h-4 w-4" />
        </foreignObject>
      </DiagramNode>
    </svg>
  );
}

function DatabaseDiagram() {
  return (
    <svg viewBox="0 0 520 170" className="h-full min-h-[160px] w-full" aria-hidden="true">
      <path d="M95 85H205" stroke="#c8c4be" strokeDasharray="4 6" />
      <path d="M315 85H425" stroke="#c8c4be" strokeDasharray="4 6" />
      <circle r="4" fill="#e84a2d">
        <animateMotion dur="1.7s" repeatCount="indefinite" path="M95 85H205" />
      </circle>
      <circle r="4" fill="#e84a2d">
        <animateMotion dur="1.7s" repeatCount="indefinite" begin="0.2s" path="M315 85H425" />
      </circle>
      <g transform="translate(255 85)">
        <ellipse cx="-70" cy="-18" rx="34" ry="12" fill="#ffffff" stroke="#c8c4be" />
        <path d="M-104-18v44c0 6.6 15.2 12 34 12s34-5.4 34-12v-44" fill="#ffffff" stroke="#c8c4be" />
        <path d="M-104 4c0 6.6 15.2 12 34 12s34-5.4 34-12" fill="none" stroke="#c8c4be" />
        <text x="-70" y="58" textAnchor="middle" className="fill-text-muted font-mono text-[6px] uppercase tracking-widest">
          MONGODB
        </text>
        <ellipse cx="70" cy="-18" rx="34" ry="12" fill="#ffffff" stroke="#c8c4be" />
        <path d="M36-18v44c0 6.6 15.2 12 34 12s34-5.4 34-12v-44" fill="#ffffff" stroke="#c8c4be" />
        <path d="M36 4c0 6.6 15.2 12 34 12s34-5.4 34-12" fill="none" stroke="#c8c4be" />
        <text x="70" y="58" textAnchor="middle" className="fill-text-muted font-mono text-[6px] uppercase tracking-widest">
          POSTGRESQL
        </text>
      </g>
    </svg>
  );
}

function LifecycleDiagram({ step }: DiagramProps) {
  const diagrams: Record<LifecycleStep['diagramType'], ReactNode> = {
    producer: <ProducerDiagram />,
    broker: <BrokerDiagram />,
    consumer: <ConsumerDiagram />,
    database: <DatabaseDiagram />,
  };

  return <>{diagrams[step.diagramType]}</>;
}

function LifecycleSection() {
  const [activeStepId, setActiveStepId] = useState(LIFECYCLE_STEPS[0].id);
  const activeStep = useMemo(
    () => LIFECYCLE_STEPS.find((step) => step.id === activeStepId) ?? LIFECYCLE_STEPS[0],
    [activeStepId],
  );
  const activeIndex = LIFECYCLE_STEPS.findIndex((step) => step.id === activeStep.id);

  return (
    <section id="how-it-works" className="border-t border-border bg-background">
      <div className="grid min-h-[600px] lg:grid-cols-[40%_60%]">
        <div className="px-8 py-24 lg:px-16 xl:px-24">
          <SectionLabel number="03" text="DATA LIFECYCLE" />

          <div className="mb-12 font-display text-5xl font-extrabold uppercase leading-[0.7] lg:text-6xl">
            <h2 className="text-text-primary">Real-Time</h2>
            <div className="text-text-secondary">Event</div>
            <div className="text-text-secondary">
              Architecture<span className="text-accent">.</span>
            </div>
          </div>

          <div>
            {LIFECYCLE_STEPS.map((step) => {
              const isActive = step.id === activeStep.id;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepId(step.id)}
                  className={[
                    'group relative flex w-full cursor-pointer items-center justify-between overflow-hidden text-left transition-colors duration-200',
                    isActive ? 'px-4 py-5 text-white' : 'border-t border-border py-5 text-text-primary',
                  ].join(' ')}
                >
                  <AnimatePresence>
                    {isActive ? (
                      <motion.span
                        layoutId="lifecycle-active-row"
                        className="absolute inset-0 bg-accent"
                        transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                      />
                    ) : null}
                  </AnimatePresence>
                  <span className="relative z-10">
                    <span
                      className={[
                        'block font-mono text-[10px] uppercase tracking-widest',
                        isActive ? 'text-white/70' : 'text-text-muted',
                      ].join(' ')}
                    >
                      {step.role}
                    </span>
                    <span
                      className={[
                        'font-display text-xl font-bold uppercase transition-colors duration-200',
                        isActive ? 'text-white' : 'text-text-primary group-hover:text-accent',
                      ].join(' ')}
                    >
                      {step.title}
                    </span>
                  </span>
                  <span
                    className={[
                      'relative z-10 font-mono text-sm',
                      isActive ? 'text-white' : 'text-text-muted',
                    ].join(' ')}
                    aria-hidden="true"
                  >
                    {isActive ? '↓' : '>'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative flex min-h-[600px] flex-col border-l border-border bg-surface-alt">
          <div className="flex items-center justify-between border-b border-border px-8 py-4">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              STEP_0{activeIndex + 1} // {activeStep.role}
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-green-600">
              PIPELINE_STATUS: OPERATIONAL
            </span>
          </div>

          <div className="flex-1 px-8 pb-4 pt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center gap-4">
                  <StepIcon type={activeStep.diagramType} />
                  <h3 className="font-display text-2xl font-bold uppercase text-text-primary">
                    {activeStep.title}
                  </h3>
                </div>

                <p className="mt-4 max-w-[480px] text-sm leading-relaxed text-text-secondary">
                  {activeStep.description}
                </p>

                <div className="mt-6 min-h-[160px] border border-dashed border-border-strong bg-surface p-8">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
                    {activeStep.panelLabel}
                  </p>
                  <LifecycleDiagram step={activeStep} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-between gap-4 border-t border-border px-8 py-3 font-mono text-[10px] uppercase tracking-widest text-text-muted">
            <span>{activeStep.statusLabels.left}</span>
            <span>{activeStep.statusLabels.center}</span>
            <span className="text-accent">{activeStep.statusLabels.right}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LifecycleSection;
