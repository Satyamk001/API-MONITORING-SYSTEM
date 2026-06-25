import { useState } from 'react';
import { useAuth } from '@/app/auth/AuthContext';
import { useTimeWindow, TimeWindow } from '@/app/TimeWindowContext';
import { NotificationPanel } from './NotificationPanel';

export function TopBar() {
  const { user } = useAuth();
  const { window, setWindow } = useTimeWindow();
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  if (!user) return null;

  const windows: { label: string; value: TimeWindow }[] = [
    { label: '1H', value: '1h' },
    { label: '24H', value: '24h' },
    { label: '7D', value: '7d' },
  ];

  return (
    <>
      <header className="fixed left-64 right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface px-8">
        {/* Left side */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            {/* Animated dot pattern */}
            <div className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-text-primary font-bold">SYSTEM ACTIVE</span>
          </div>
          
          <div className="h-4 w-px bg-border" />
          
          <div className="flex items-center gap-2 text-text-muted">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            <span className="font-mono text-[9px] uppercase tracking-widest">APIScope Core</span>
          </div>

          <div className="h-4 w-px bg-border" />

          <div className="flex items-center gap-3">
            <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">Window</span>
            <div className="flex border border-border bg-surface-alt">
              {windows.map((w, i) => (
                <div key={w.value} className="flex">
                  <button
                    onClick={() => setWindow(w.value)}
                    className={`px-3 py-1.5 font-mono text-[9px] transition-colors ${
                      window === w.value
                        ? 'bg-accent text-white font-bold'
                        : 'text-text-muted hover:text-text-primary'
                    }`}
                  >
                    {w.label}
                  </button>
                  {i < windows.length - 1 && <div className="w-px bg-border" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsNotificationOpen(true)}
              className="relative flex h-8 w-8 items-center justify-center border border-border bg-surface-alt text-text-muted hover:text-text-primary transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {/* Notification Badge */}
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
            </button>
          </div>

          <div className="h-8 w-px bg-border" />

          <div className="flex items-center">
            <div className="border border-border bg-surface-alt px-4 py-2 flex items-center gap-3">
              <p className="font-mono text-[9px] uppercase tracking-widest text-text-primary">
                <span className="text-text-muted mr-2">ROLE //</span> 
                {user.role === 'super_admin' ? 'ROOT' : 
                 user.role === 'client_admin' ? 'ADMIN' : 'VIEWER'}
              </p>
            </div>
          </div>
        </div>
      </header>
      
      <NotificationPanel 
        open={isNotificationOpen} 
        onClose={() => setIsNotificationOpen(false)} 
      />
    </>
  );
}
