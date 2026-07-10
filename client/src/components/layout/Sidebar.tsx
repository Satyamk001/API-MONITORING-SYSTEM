import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '@/app/auth/AuthContext';
import Button from '@/components/shared/Button';

const NAV_ITEMS = [
  { path: '/app/dashboard', label: 'Dashboard', icon: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z', roles: ['super_admin', 'client_admin', 'client_viewer'] },
  { path: '/app/live-traffic', label: 'Live Traffic', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z', roles: ['super_admin', 'client_admin', 'client_viewer'] },
  { path: '/docs', label: 'Documentation', icon: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z', roles: ['super_admin', 'client_admin', 'client_viewer'], external: true },
  { path: '/app/organizations', label: 'Organizations', icon: 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5', roles: ['super_admin'] },
  { path: '/app/team-members', label: 'Team Members', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75', roles: ['client_admin'] },
  { path: '/app/api-keys', label: 'API Keys', icon: 'M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4', roles: ['client_admin', 'client_viewer'] },
  { path: '/app/org-settings', label: 'Org Settings', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z', roles: ['client_admin'] },
  { path: '/app/settings', label: 'System Settings', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z', roles: ['super_admin'] },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const visibleItems = NAV_ITEMS.filter(item => item.roles.includes(user.role));

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-border bg-surface">
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center border-b border-border px-6">
        <Link to="/app/dashboard" className="group flex items-center">
          <span className="font-display text-2xl font-bold uppercase tracking-normal text-text-primary">
            APIScope<span className="text-accent">.</span>
          </span>
        </Link>
      </div>

      {/* Navigation section label */}
      <div className="px-6 pb-2 pt-6 flex items-center gap-2">
        <span className="h-px w-2 bg-accent" />
        <span className="font-mono text-[9px] uppercase tracking-widest text-text-primary font-bold">
          NAVIGATION
        </span>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto px-2 py-2">
        {visibleItems.map(item => {
          const isActive = !item.external && location.pathname.startsWith(item.path);
          const className = `group flex items-center px-4 py-3 mb-1 font-mono text-[10px] uppercase tracking-widest transition-colors ${isActive ? 'bg-surface-alt text-text-primary' : 'text-text-muted hover:bg-surface-alt hover:text-text-primary'}`;

          const activeIndicator = isActive ? <span className="mr-2 h-1.5 w-1.5 shrink-0 bg-accent" /> : null;

          if (item.external) {
            return (
              <a
                key={item.path}
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {activeIndicator}
                <svg
                  className={`mr-3 h-4 w-4 ${isActive ? 'text-accent' : 'text-text-muted group-hover:text-text-primary'}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                >
                  <path d={item.icon} />
                </svg>
                {item.label}
                <svg className="ml-auto h-3 w-3 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6 M15 3h6v6 M10 14L21 3" />
                </svg>
              </a>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={className}
            >
              {activeIndicator}
              <svg
                className={`mr-3 h-4 w-4 ${isActive ? 'text-accent' : 'text-text-muted group-hover:text-text-primary'}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              >
                <path d={item.icon} />
              </svg>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User Footer */}
      <div className="shrink-0 border-t border-border p-4 bg-background">
        <div className="mb-4 flex items-center border border-dark-panel-border bg-dark-panel p-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-accent font-mono text-[10px] uppercase text-white font-bold relative">
            <div className="absolute -top-1 -right-1 h-2 w-2 bg-status-online border border-dark-panel" />
            {user.username.substring(0, 2)}
          </div>
          <div className="ml-3 min-w-0 flex-1">
            <p className="truncate font-mono text-[10px] text-dark-panel-text font-bold uppercase tracking-widest">{user.username}</p>
            <p className="truncate font-mono text-[8px] uppercase tracking-widest text-dark-panel-text opacity-50 mt-0.5">
              {user.role}
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          onClick={logout}
          className="w-full justify-center"
          icon={<svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9" /></svg>}
        >
          Terminate Session
        </Button>
      </div>
    </aside>
  );
}
