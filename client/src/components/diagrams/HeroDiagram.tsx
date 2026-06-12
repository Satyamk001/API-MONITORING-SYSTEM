import { motion } from 'framer-motion';

type IconName = 'zap' | 'queue' | 'cpu' | 'database';

interface DiagramNode {
  label: string;
  sublabel: string;
  icon: IconName;
  x: number;
  y: number;
}

const nodes: DiagramNode[] = [
  { label: 'INGEST', sublabel: 'Express API', icon: 'zap', x: 15, y: 25 },
  { label: 'RABBITMQ', sublabel: 'Durable Queue', icon: 'queue', x: 50, y: 25 },
  { label: 'CONSUMER', sublabel: 'Event Worker', icon: 'cpu', x: 50, y: 75 },
  { label: 'DATABASES', sublabel: 'Mongo + PG', icon: 'database', x: 85, y: 75 },
];

function NodeIcon({ name }: { name: IconName }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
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
        <path d="M6 6h12v4H6z" />
        <path d="M6 14h12v4H6z" />
        <path d="M9 10v4M15 10v4" />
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
      <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </svg>
  );
}

function HeroDiagram() {
  return (
    <div className="relative aspect-[4/3] w-full max-w-[660px] overflow-hidden rounded-md border border-gray-300 p-6">
      {/* Background Grid */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="hero-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#f0f0f0" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      {/* Pipeline Flow Lines & Animated Packets */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Dashed pipeline tracks between nodes */}
        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1];
          return (
            <line
              key={`track-${node.label}`}
              x1={node.x}
              y1={node.y}
              x2={next.x}
              y2={next.y}
              stroke="#d4d4d8"
              strokeWidth="0.4"
              strokeDasharray="1.5 2"
            />
          );
        })}

        {/* Circuit Breaker gate icon between INGEST and RABBITMQ */}
        <g transform="translate(32.5 22)">
          <rect x="-2" y="-2" width="4" height="6" fill="none" stroke="#e84a2d" strokeWidth="0.3" rx="0.5" />
          <line x1="0" y1="-2" x2="0" y2="4" stroke="#22c55e" strokeWidth="0.4" />
        </g>
        <text
          x="32.5"
          y="31"
          textAnchor="middle"
          fill="#a1a1aa"
          fontSize="2"
          fontFamily="monospace"
          letterSpacing="0.1"
        >
          CB
        </text>

        {/* Animated data packets flowing left to right */}
        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1];
          return (
            <g key={`packet-${node.label}`}>
              {/* Glow */}
              <circle r="2.5" fill="#e84a2d" fillOpacity="0.25">
                <animateMotion
                  dur={`${1.8 + i * 0.3}s`}
                  repeatCount="indefinite"
                  begin={`${i * 0.5}s`}
                  path={`M ${node.x} ${node.y} L ${next.x} ${next.y}`}
                />
              </circle>
              {/* Core dot */}
              <circle r="0.8" fill="#e84a2d">
                <animateMotion
                  dur={`${1.8 + i * 0.3}s`}
                  repeatCount="indefinite"
                  begin={`${i * 0.5}s`}
                  path={`M ${node.x} ${node.y} L ${next.x} ${next.y}`}
                />
              </circle>
            </g>
          );
        })}
      </svg>

      {/* Entry Point Sonar Rings on INGEST node */}
      <div
        className="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        style={{ left: `${nodes[0].x}%`, top: `${nodes[0].y}%` }}
      >
        <svg className="pointer-events-none absolute h-20 w-20 -translate-x-0 -translate-y-0" viewBox="0 0 80 80">
          <motion.circle
            cx="40"
            cy="40"
            r="14"
            fill="none"
            stroke="#e84a2d"
            strokeWidth="0.5"
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.circle
            cx="40"
            cy="40"
            r="14"
            fill="none"
            stroke="#e84a2d"
            strokeWidth="0.5"
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1.25, ease: 'easeOut' }}
          />
        </svg>
      </div>

      {/* Pipeline Nodes */}
      {nodes.map((node, index) => (
        <motion.div
          key={node.label}
          className="absolute cursor-pointer flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.2, ease: 'easeOut' }}
          whileHover={{ scale: 1.1, transition: { duration: 0.2, delay: 0 } }}
        >
          <div
            className={[
              'flex h-14 w-14 items-center justify-center border shadow-sm',
              index === 0
                ? 'border-[#e84a2d] bg-black text-white'
                : 'border-gray-200 bg-white text-gray-600',
            ].join(' ')}
          >
            <NodeIcon name={node.icon} />
          </div>
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.2em] text-gray-500">
            {node.label}
          </span>
          <span className="font-mono text-[7px] uppercase tracking-wider text-gray-400">
            {node.sublabel}
          </span>
        </motion.div>
      ))}

      {/* Pipeline direction label */}
      <div className="absolute bottom-3 right-4 font-mono text-[8px] uppercase tracking-widest text-gray-400">
        DATA FLOW →
      </div>
    </div>
  );
}

export default HeroDiagram;