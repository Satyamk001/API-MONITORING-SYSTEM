import { useAuth } from '@/app/auth/AuthContext';
import { useOrgDetails } from '@/hooks/useOrgDetails';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';

export default function OrgSettingsPage() {
  const { user } = useAuth();
  const { data: org, isLoading, error } = useOrgDetails(user?.clientId);

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">Loading organization settings...</div>;
  }

  if (error || !org) {
    return <div className="flex h-64 items-center justify-center font-mono text-sm text-accent">Error loading organization settings</div>;
  }

  const fields = [
    { label: 'Organization Name', value: org.name },
    { label: 'Contact Email', value: org.email },
    { label: 'Routing Slug', value: `/${org.slug}` },
    { label: 'Website', value: org.website || '—' },
    { label: 'Description', value: org.description || '—' },
    { label: 'Data Retention', value: `${org.settings?.dataRetentionDays || 30} days` },
    { label: 'Alerts', value: org.settings?.alertsEnabled ? 'Enabled' : 'Disabled' },
    { label: 'Timezone', value: org.settings?.timezone || 'UTC' },
    { label: 'Status', value: org.isActive ? 'Active' : 'Inactive', accent: true },
    { label: 'Created', value: org.createdAt ? new Date(org.createdAt).toLocaleDateString() : '—' },
  ];

  return (
    <div className="space-y-12 pb-12">
      <RevealWrapper>
        <div>
          <SectionLabel number="08" text="CONFIGURATION" />
          <div className="font-display text-5xl font-extrabold uppercase leading-[0.8] xl:text-6xl mb-4">
            <div className="text-text-primary">Organization</div>
            <div className="text-text-secondary">Settings<span className="text-accent">.</span></div>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
            View your organization's configuration and data policies.
          </p>
        </div>
      </RevealWrapper>

      <RevealWrapper delay={0.2}>
        <div className="border border-border bg-surface">
          {/* Dark Panel Header */}
          <div className="flex items-center justify-between border-b border-border bg-dark-panel px-5 py-3">
            <div className="flex items-center gap-4">
              <span className="font-mono text-[9px] uppercase tracking-widest text-dark-panel-text">
                CONFIG // ORG_DETAILS
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`h-1.5 w-1.5 ${org.isActive ? 'bg-accent' : 'bg-[#c73d25]'}`} />
              <span className="font-mono text-[9px] uppercase tracking-widest text-accent font-bold">
                {org.isActive ? 'ACTIVE' : 'INACTIVE'}
              </span>
            </div>
          </div>

          {/* Settings Grid */}
          <div className="divide-y divide-border">
            {fields.map((field) => (
              <div key={field.label} className="flex flex-col sm:flex-row sm:items-center px-6 py-5 gap-2 sm:gap-0">
                <div className="sm:w-1/3">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">{field.label}</span>
                </div>
                <div className="sm:w-2/3">
                  <span className={`font-mono text-[10px] tracking-widest font-bold ${field.accent ? 'text-accent' : 'text-text-primary'}`}>
                    {field.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Note */}
          {/* <div className="border-t border-border bg-surface-alt px-6 py-4">
            <p className="font-mono text-[8px] uppercase tracking-widest text-text-muted">
              Contact your system administrator to modify organization settings.
            </p>
          </div> */}
        </div>
      </RevealWrapper>
    </div>
  );
}
