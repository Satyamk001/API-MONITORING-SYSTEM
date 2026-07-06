import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import RevealWrapper from '@/components/animations/RevealWrapper';
import HeroDiagram from '@/components/diagrams/HeroDiagram';
import Button from '@/components/shared/Button';
import RequestAccessDialog from '@/components/shared/RequestAccessDialog';
import SectionLabel from '@/components/shared/SectionLabel';
import { useAuth } from '@/app/auth/AuthContext';
import { CpuArchitecture } from '@/components/ui/cpu-architecture';

const PAYLOAD_BLOCKS = [
  { id: 1, text: '{ }', left: '10%', size: 'text-2xl', delay: 0, duration: 15 },
  { id: 2, text: '200 OK', left: '25%', size: 'text-xs', delay: 2, duration: 20 },
  { id: 3, text: 'POST', left: '42%', size: 'text-sm', delay: 5, duration: 18 },
  { id: 4, text: '[ ]', left: '55%', size: 'text-3xl', delay: 1, duration: 22 },
  { id: 5, text: '404', left: '70%', size: 'text-xs', delay: 8, duration: 16 },
  { id: 6, text: 'GET', left: '85%', size: 'text-sm', delay: 4, duration: 19 },
  { id: 7, text: '{"req": 1}', left: '92%', size: 'text-xs', delay: 10, duration: 25 },
  { id: 8, text: '500', left: '5%', size: 'text-xs', delay: 12, duration: 17 },
  { id: 9, text: 'PATCH', left: '32%', size: 'text-sm', delay: 15, duration: 21 },
  { id: 10, text: '201', left: '80%', size: 'text-xs', delay: 7, duration: 14 },
];

function PlayIcon() {
  return (
    <span
      aria-hidden="true"
      className="h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-current"
    />
  );
}

function HeroSection() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading } = useAuth();
  const [dialogOpen, setDialogOpen] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 40, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 15 });

  const flashlightBg = useMotionTemplate`radial-gradient(700px circle at ${springX}px ${springY}px, rgba(232,74,45,0.06), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <section
      className="relative flex min-h-screen w-full overflow-hidden bg-background px-8 pt-14 lg:px-16 xl:px-24"
      onMouseMove={handleMouseMove}
    >
      {/* 1. Background Layer: Flashlight & Grid & Blocks */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* Subtle SVG Grid */}
        <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden="true">
          <defs>
            <pattern id="hero-bg-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-bg-grid)" />
        </svg>




        {/* Floating Payload Blocks */}
        {PAYLOAD_BLOCKS.map((block) => (
          <motion.div
            key={block.id}
            className={`absolute bottom-[-10%] z-0 font-mono font-bold text-text-muted ${block.size}`}
            style={{ left: block.left }}
            initial={{ y: 0, opacity: 0 }}
            animate={{
              y: ['0vh', '-120vh'],
              opacity: [0, 0.25, 0.25, 0],
            }}
            transition={{
              duration: block.duration,
              repeat: Infinity,
              delay: block.delay,
              ease: 'linear',
            }}
          >
            {block.text}
          </motion.div>
        ))}

        {/* Interactive Flashlight Aura */}
        <motion.div className="absolute inset-0 z-10" style={{ background: flashlightBg }} />

        {/* Top/Bottom Fade to blend cleanly with navbar and next section */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      {/* 2. Content Layer: Needs z-10 to stay above background */}
      <div className="relative z-10 flex w-full flex-col justify-center py-20 md:w-[52%] pointer-events-auto">
        <RevealWrapper delay={0}>
          <SectionLabel number="01" text="API MONITORING" />
        </RevealWrapper>
        {/* Giant CPU Architecture Background Pattern */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.12]">
          <div className="w-[150%] max-w-[1200px] md:w-full md:max-w-[800px]">
            <CpuArchitecture />
          </div>
        </div>
        <div className="font-display text-7xl font-extrabold uppercase leading-[0.7] text-text-primary lg:text-8xl xl:text-9xl">
          <RevealWrapper delay={0.05}>
            <h1>Monitor</h1>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <div className="text-text-secondary">Every API</div>
          </RevealWrapper>
          <RevealWrapper delay={0.15}>
            <div>
              Call<span className="text-accent">.</span>
            </div>
          </RevealWrapper>
        </div>

        <RevealWrapper delay={0.2}>
          <p className="mt-6 max-w-[340px] font-sans text-sm leading-relaxed text-text-muted">
            Track, process, analyze, and understand every API request across your infrastructure
            with complete visibility.
          </p>
        </RevealWrapper>

        <RevealWrapper delay={0.25}>
          <div className="mt-8 flex flex-wrap gap-3">
            {!isLoading && isAuthenticated ? (
              <Button variant="primary" onClick={() => navigate('/app/dashboard')}>Go to Dashboard →</Button>
            ) : (
              <>
                <Button variant="primary" onClick={() => setDialogOpen(true)}>Request Access</Button>
                <Button variant="outline" icon={<PlayIcon />} onClick={() => {
                  navigate('/login?demo=true');
                }}>
                  Live Demo
                </Button>
              </>
            )}
          </div>
        </RevealWrapper>
      </div>

      {/* 3. Diagram Layer: Needs z-10 */}
      <div className="pointer-events-auto hidden min-w-0 w-[48%] items-center justify-end border-l border-border md:flex">
        <HeroDiagram />
      </div>
      <RequestAccessDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </section>
  );
}

export default HeroSection;
