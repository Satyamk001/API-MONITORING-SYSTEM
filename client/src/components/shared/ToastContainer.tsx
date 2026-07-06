import { AnimatePresence, motion } from 'framer-motion';
import { useToast } from '@/hooks/useToast';

export function ToastContainer() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex items-center justify-between min-w-[300px] max-w-md p-4 shadow-card-hover font-mono text-[10px] uppercase tracking-widest ${
              t.type === 'success' ? 'bg-[#10b981]/10 border border-[#10b981] text-[#10b981]' :
              t.type === 'error' ? 'bg-[#c73d25]/10 border border-[#c73d25] text-[#c73d25]' :
              'bg-surface-alt border border-border text-text-primary'
            }`}
          >
            <span>{t.message}</span>
            <button
              onClick={() => dismiss(t.id)}
              className="ml-4 opacity-50 hover:opacity-100 transition-opacity"
              aria-label="Dismiss"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
