import Drawer from '@/components/shared/Drawer';
import { useDashboard } from '@/hooks/useDashboard';
import { useAuth } from '@/app/auth/AuthContext';

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
}

export function NotificationPanel({ open, onClose }: NotificationPanelProps) {
  const { user } = useAuth();
  
  // Reuse useDashboard to fetch recent activity for notifications
  // Using the same query keys means it leverages the cache if already fetched!
  const isSuperAdmin = user?.role === 'super_admin';
  const dashboardClientId = isSuperAdmin ? undefined : user?.clientId; // If super admin, we'll get global notifications for now
  
  const { data, isLoading } = useDashboard(dashboardClientId);
  
  // Derive notifications from recent activity where errors > 0 or just high traffic
  const recentActivity = data?.recentActivity || [];
  
  const notifications = recentActivity
    .filter(activity => activity.errorHits > 0 || activity.totalHits > 1000)
    .sort((a, b) => new Date(b.timeBucket).getTime() - new Date(a.timeBucket).getTime())
    .slice(0, 15); // Show top 15 recent significant events

  return (
    <Drawer open={open} onClose={onClose} title="NOTIFICATIONS // SYSTEM EVENTS">
      <div className="p-6">
        {isLoading ? (
          <div className="flex h-32 items-center justify-center font-mono text-[10px] text-text-muted uppercase tracking-widest">
            Loading system events...
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex h-32 flex-col items-center justify-center border border-border bg-surface-alt p-6 text-center">
            <svg className="mb-3 h-6 w-6 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">NO ACTIVE ALERTS</span>
          </div>
        ) : (
          <div className="space-y-4">
            {notifications.map((item, index) => {
              const isError = item.errorHits > 0;
              const date = new Date(item.timeBucket);
              
              return (
                <div key={index} className="border border-border bg-surface p-4 transition-colors hover:bg-surface-alt">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 ${isError ? 'bg-accent' : 'bg-border-strong'}`} />
                      <span className={`font-mono text-[9px] uppercase tracking-widest font-bold ${isError ? 'text-accent' : 'text-text-primary'}`}>
                        {isError ? 'EXCEPTION THROWN' : 'TRAFFIC SURGE'}
                      </span>
                    </div>
                    <span className="font-mono text-[9px] text-text-muted uppercase tracking-widest">
                      {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] text-text-primary uppercase tracking-widest">
                      {item.serviceName}
                    </p>
                    <p className="font-mono text-[10px] text-text-muted">
                      {item.method} {item.endpoint}
                    </p>
                  </div>
                  
                  <div className="mt-3 flex gap-4 border-t border-border pt-3">
                    <div className="flex flex-col">
                      <span className="font-mono text-[8px] text-text-muted uppercase tracking-widest">HITS</span>
                      <span className="font-mono text-[10px] text-text-primary font-bold">{item.totalHits.toLocaleString()}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-mono text-[8px] text-text-muted uppercase tracking-widest">ERRORS</span>
                      <span className={`font-mono text-[10px] font-bold ${isError ? 'text-accent' : 'text-text-primary'}`}>
                        {item.errorHits.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-mono text-[8px] text-text-muted uppercase tracking-widest">LATENCY</span>
                      <span className="font-mono text-[10px] text-text-primary font-bold">{item.avgLatency}ms</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Drawer>
  );
}
