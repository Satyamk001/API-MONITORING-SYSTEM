import { motion } from 'framer-motion';

type IconName = 'zap' | 'cpu' | 'shield' | 'database';

interface DiagramNode {
  label: string;
  icon: IconName;
  x: number;
  y: number;
}

const nodes: DiagramNode[] = [
  { label: 'RECEIVE', icon: 'zap', x: 20, y: 20 },
  { label: 'PROCESS', icon: 'cpu', x: 80, y: 20 },
  { label: 'SECURE', icon: 'shield', x: 20, y: 80 },
  { label: 'STORAGE', icon: 'database', x: 80, y: 80 },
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
  };

  if (name === 'zap') {
    return (
      <svg {...common}>
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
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

  if (name === 'shield') {
    return (
      <svg {...common}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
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
    <div className="relative aspect-[4/3] w-full max-w-[480px] overflow-hidden rounded-md border border-gray-100 bg-white p-6 shadow-sm">
      {/* Background Grid */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="hero-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#f0f0f0" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Radar Sweep Pipeline (Solid orange rotating line) */}
        <motion.line
          x1="50"
          y1="50"
          x2="50"
          y2="-50"
          stroke="#e84a2d"
          strokeWidth="1.5"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
          style={{ originX: 0.5, originY: 1 }}
        />

        {/* Static Dashed Tracks */}
        {nodes.map((node) => (
          <line
            key={`track-${node.label}`}
            x1={node.x}
            y1={node.y}
            x2="50"
            y2="50"
            stroke="#d4d4d8"
            strokeWidth="0.4"
            strokeDasharray="1.5 2"
          />
        ))}

        {/* Moving Data Packets with Glow */}
        {nodes.map((node, index) => (
          <g key={`packet-${node.label}`}>
            <circle r="0.8" fill="#e84a2d" />
            <circle r="2.5" fill="#e84a2d" fillOpacity="0.3" />
            <animateMotion
              dur="2s"
              repeatCount="indefinite"
              begin={`${index * 0.4}s`}
              path={`M ${node.x} ${node.y} L 50 50`}
            />
          </g>
        ))}
      </svg>

      {/* Central Node */}
      <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#e84a2d] bg-black shadow-[0_0_35px_12px_rgba(232,74,45,0.4)]">
        <div className="h-2 w-2 rounded-full bg-[#e84a2d]" />

        {/* Expanding Sonar Rings */}
        <svg className="absolute inset-1/2 pointer-events-none h-24 w-24 -translate-x-1/2 -translate-y-1/2" viewBox="0 0 96 96">
          <motion.circle
            cx="48"
            cy="48"
            r="18"
            fill="none"
            stroke="#e84a2d"
            strokeWidth="0.5"
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.circle
            cx="48"
            cy="48"
            r="18"
            fill="none"
            stroke="#e84a2d"
            strokeWidth="0.5"
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1.25, ease: 'easeOut' }}
          />
        </svg>
      </div>

      {/* Peripheral Nodes */}
      {nodes.map((node) => (
        <div
          key={node.label}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          <div className="flex h-11 w-11 items-center justify-center border border-gray-200 bg-white text-gray-600 shadow-sm">
            <NodeIcon name={node.icon} />
          </div>
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.2em] text-gray-500">
            {node.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default HeroDiagram;