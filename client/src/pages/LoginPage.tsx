import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useAuth } from '@/app/auth/AuthContext';
import { demoUsers } from '@/constants/demoData';
import CursorDot from '@/components/animations/CursorDot';
import RevealWrapper from '@/components/animations/RevealWrapper';
import SectionLabel from '@/components/shared/SectionLabel';
import Button from '@/components/shared/Button';
import { CpuArchitecture } from '@/components/ui/cpu-architecture';

const PAYLOAD_BLOCKS = [
  { id: 1, text: '{ }', left: '10%', size: 'text-2xl', delay: 0, duration: 15 },
  { id: 2, text: '200 OK', left: '25%', size: 'text-xs', delay: 2, duration: 20 },
  { id: 3, text: 'POST', left: '42%', size: 'text-sm', delay: 5, duration: 18 },
  { id: 4, text: '[ ]', left: '55%', size: 'text-3xl', delay: 1, duration: 22 },
  { id: 5, text: '404', left: '70%', size: 'text-xs', delay: 8, duration: 16 },
  { id: 6, text: 'GET', left: '85%', size: 'text-sm', delay: 4, duration: 19 },
  { id: 7, text: '{"req": 1}', left: '92%', size: 'text-xs', delay: 10, duration: 25 },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, demoLogin, isAuthenticated, isLoading } = useAuth();
  
  const isDemo = searchParams.get('demo') === 'true';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Redirect already-authenticated users to the dashboard
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate('/app/dashboard', { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate]);

  useEffect(() => {
    if (isDemo) {
      setUsername('admin_demo');
      setPassword('supersecret123');
    }
  }, [isDemo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    
    setError('');
    setIsSubmitting(true);

    try {
      if (isDemo) {
        // Demo mode: no API calls, use local demo data
        demoLogin(username);
      } else {
        // Real mode: hit the backend
        await login(username, password);
      }
      navigate('/app/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
      setIsSubmitting(false); // Only re-enable on error, otherwise we navigate away
    }
  };

  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-background font-sans overflow-hidden">
      <CursorDot />
      
      {/* Left Panel: Branding & Visuals */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { x: '-100%' }}
        animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative hidden lg:flex w-[55%] flex-col justify-center bg-dark-panel p-16 xl:p-24 overflow-hidden border-r border-border"
      >
        <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.08]">
          <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <pattern id="login-bg-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#login-bg-grid)" />
          </svg>
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.05] z-0">
          <div className="w-[150%] max-w-[1200px]">
            <CpuArchitecture />
          </div>
        </div>

        {PAYLOAD_BLOCKS.map((block) => (
          <motion.div
            key={block.id}
            className={`absolute bottom-[-10%] z-0 font-mono font-bold text-dark-panel-text ${block.size}`}
            style={{ left: block.left }}
            initial={{ y: prefersReducedMotion ? '-50vh' : 0, opacity: 0 }}
            animate={{
              y: prefersReducedMotion ? '-50vh' : ['0vh', '-120vh'],
              opacity: prefersReducedMotion ? 0.2 : [0, 0.4, 0.4, 0],
            }}
            transition={{
              duration: prefersReducedMotion ? 1 : block.duration,
              repeat: prefersReducedMotion ? 0 : Infinity,
              delay: block.delay,
              ease: 'linear',
            }}
          >
            {block.text}
          </motion.div>
        ))}

        <div className="relative z-10 w-full max-w-2xl">
          <RevealWrapper delay={0.2}>
            <SectionLabel text="SYSTEM AUTHENTICATION" />
          </RevealWrapper>
          
          <div className="font-display text-6xl font-extrabold uppercase leading-[0.8] xl:text-8xl mt-6">
            <RevealWrapper delay={0.3}>
              <div className="text-dark-panel-text">Secure</div>
            </RevealWrapper>
            <RevealWrapper delay={0.4}>
              <div className="text-text-muted opacity-50">Access</div>
            </RevealWrapper>
            <RevealWrapper delay={0.5}>
              <div className="text-dark-panel-text">
                Gateway<span className="text-accent">.</span>
              </div>
            </RevealWrapper>
          </div>

          <RevealWrapper delay={0.6}>
            <p className="mt-8 max-w-[400px] font-mono text-[10px] uppercase tracking-widest text-dark-panel-text opacity-70 leading-relaxed">
              APIScope Telemetry Engine // Node authentication required for infrastructure access and monitoring dashboard.
            </p>
          </RevealWrapper>
        </div>
      </motion.div>

      {/* Right Panel: Login Form */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
        className="relative flex w-full lg:w-[45%] flex-col justify-center px-8 py-16 sm:px-16 xl:px-24 z-10"
      >
        <div className="w-full max-w-md mx-auto">
          <div className="mb-12">
            <RevealWrapper delay={0.6}>
              <SectionLabel text="IDENTITY VERIFICATION" />
            </RevealWrapper>
          </div>

          <RevealWrapper delay={0.7}>
            <form onSubmit={handleSubmit} className="space-y-8">
              {error && (
                <div className="border border-accent-deep bg-accent-deep/5 p-4 text-center font-mono text-[10px] uppercase tracking-widest text-accent-deep">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-3 block font-mono text-[10px] uppercase tracking-widest text-text-muted">
                  Identity Handle
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <span className="h-1.5 w-1.5 bg-accent" />
                  </div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full border border-border bg-surface py-4 pl-10 pr-4 font-mono text-sm text-text-primary outline-none focus:border-text-primary transition-colors rounded-none"
                    required
                  />
                </div>
                <p className="mt-3 font-mono text-[9px] uppercase tracking-widest text-text-muted ml-1">
                  Demo nodes: admin_demo, client_admin_demo, viewer_demo
                </p>
              </div>

              <div>
                <label className="mb-3 block font-mono text-[10px] uppercase tracking-widest text-text-muted">
                  Access Secret
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <span className="h-1.5 w-1.5 bg-text-muted" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-border bg-surface py-4 pl-10 pr-4 font-mono text-sm tracking-widest text-text-primary outline-none focus:border-text-primary transition-colors rounded-none"
                    required
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit" variant="primary" className="w-full py-4" disabled={isSubmitting}>
                  {isSubmitting ? 'Authenticating...' : 'Authenticate →'}
                </Button>
              </div>
            </form>
          </RevealWrapper>
          
          <RevealWrapper delay={0.8}>
            <div className="mt-16 border-t border-border pt-8 text-left">
              <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted mb-2">
                APIScope Infrastructure Node // Restricted Access
              </p>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-text-muted" />
                <p className="font-mono text-[9px] uppercase tracking-widest text-text-primary">
                  Protocol: Abort
                </p>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </motion.div>
    </div>
  );
}
