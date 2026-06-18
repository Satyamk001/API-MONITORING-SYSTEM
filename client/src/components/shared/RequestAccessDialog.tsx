import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface RequestAccessDialogProps {
  open: boolean;
  onClose: () => void;
}

type DialogStep = 'form' | 'success';

function RequestAccessDialog({ open, onClose }: RequestAccessDialogProps) {
  const [step, setStep] = useState<DialogStep>('form');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);

  // Reset dialog state when opened
  useEffect(() => {
    if (open) {
      setStep('form');
      setFullName('');
      setEmail('');
      setOrganization('');
      setIsConnecting(false);
    }
  }, [open]);

  // Handle escape key to close dialog
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (open) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !organization) return;
    
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setStep('success');
    }, 1000);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] border border-border bg-surface shadow-2xl flex flex-col rounded-none overflow-hidden"
          >
            {/* Header */}
            <div className="flex h-12 items-center justify-between bg-dark-panel px-4 border-b border-border-strong/10">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-dark-panel-text">
                  PROTOCOL: INBOUND_REQUEST
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-text-muted hover:text-white transition-colors duration-150"
                aria-label="Close dialog"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content Body */}
            {step === 'form' ? (
              <form onSubmit={handleSubmit} className="px-8 pt-8 pb-6 md:px-10 md:pt-10 flex flex-col bg-surface">
                <h2 className="font-display text-[30px] font-extrabold uppercase leading-none tracking-wide text-text-primary">
                  REQUEST ACCESS
                </h2>
                <p className="mt-2.5 font-mono text-[9px] uppercase tracking-widest text-text-muted leading-relaxed">
                  ENTER YOUR CREDENTIALS FOR INFRASTRUCTURE DEPLOYMENT.
                </p>

                <div className="mt-8 flex flex-col gap-5">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-widest text-text-secondary">
                      FULL NAME
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="OPERATOR_NAME"
                      className="w-full rounded-none border border-border bg-surface-alt px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-muted/40 focus:border-border-strong focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Work Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-widest text-text-secondary">
                      WORK EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="NODE_ENDPOINT@DOMAIN.COM"
                      className="w-full rounded-none border border-border bg-surface-alt px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-muted/40 focus:border-border-strong focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Organization */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-widest text-text-secondary">
                      ORGANIZATION
                    </label>
                    <input
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="ENTITY_IDENTIFIER"
                      className="w-full rounded-none border border-border bg-surface-alt px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-muted/40 focus:border-border-strong focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isConnecting}
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-none bg-dark-panel py-4 px-6 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:bg-black disabled:pointer-events-none disabled:opacity-50"
                >
                  {isConnecting ? (
                    'INITIALIZING CONNECTION...'
                  ) : (
                    <>
                      INITIALIZE CONNECTION <span className="text-sm select-none">→</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="px-8 py-12 md:px-10 flex flex-col items-center justify-center text-center bg-surface">
                <div className="flex h-[72px] w-[72px] items-center justify-center border border-accent bg-transparent mb-6 select-none">
                  <svg
                    className="h-8 w-8 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="square" strokeLinejoin="miter" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="font-display text-[26px] font-extrabold uppercase leading-none tracking-wide text-text-primary">
                  TRANSMISSION RECEIVED
                </h2>
                <p className="mt-4 max-w-[280px] font-mono text-[9px] uppercase tracking-widest text-text-muted leading-relaxed">
                  OUR ENGINEERING TEAM WILL CONTACT YOU SHORTLY FOR ONBOARDING.
                </p>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-border bg-surface px-8 py-4">
              <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-text-muted">
                // SYSTEM_ID: OWLPI_VAULT
              </span>
              <div className="flex items-center gap-2.5">
                <svg className="h-3 w-3 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="9" />
                </svg>
                <svg className="h-3.5 w-3.5 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter">
                  <rect x="5" y="11" width="14" height="10" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default RequestAccessDialog;
