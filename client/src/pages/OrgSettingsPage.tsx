import { useState, useEffect } from 'react';
import { useAuth } from '@/app/auth/AuthContext';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import { useOrgDetails } from '@/hooks/useOrgDetails';
import { clientService } from '@/services/clientService';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Button from '@/components/shared/Button';
import { useToast } from '@/hooks/useToast';

export default function OrgSettingsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { data: org, isLoading, error } = useOrgDetails(user?.clientId);
  const queryClient = useQueryClient();

  const isAdmin = user?.role === 'client_admin' || user?.role === 'super_admin';
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', website: '', description: '', dataRetentionDays: 30, alertsEnabled: true, timezone: 'UTC'
  });
  const [updateError, setUpdateError] = useState('');

  useEffect(() => {
    if (org) {
      setFormData({
        name: org.name || '',
        email: org.email || '',
        website: org.website || '',
        description: org.description || '',
        dataRetentionDays: org.settings?.dataRetentionDays || 30,
        alertsEnabled: org.settings?.alertsEnabled ?? true,
        timezone: org.settings?.timezone || 'UTC'
      });
    }
  }, [org]);

  const updateProfileMutation = useMutation({
    mutationFn: () => clientService.updateClient(org!._id, {
      name: formData.name, email: formData.email, website: formData.website, description: formData.description
    }),
  });

  const updateSettingsMutation = useMutation({
    mutationFn: () => clientService.updateClientSettings(org!._id, {
      dataRetentionDays: Number(formData.dataRetentionDays),
      alertsEnabled: formData.alertsEnabled,
      timezone: formData.timezone
    })
  });

  const handleSave = async () => {
    try {
      setUpdateError('');
      await Promise.all([
        updateProfileMutation.mutateAsync(),
        updateSettingsMutation.mutateAsync()
      ]);
      queryClient.invalidateQueries({ queryKey: ['org', user?.clientId] });
      setIsEditing(false);
      toast.success('Organization settings updated successfully');
    } catch (err: any) {
      setUpdateError(err.message || 'Failed to update settings');
      toast.error(err.message || 'Failed to update settings');
    }
  };

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">Loading organization settings...</div>;
  }

  if (error || !org) {
    return <div className="flex h-64 items-center justify-center font-mono text-sm text-accent">Error loading organization settings</div>;
  }

  const fields = [
    { label: 'Organization Name', value: org.name, key: 'name', type: 'text' },
    { label: 'Contact Email', value: org.email, key: 'email', type: 'email' },
    { label: 'Routing Slug', value: `/${org.slug}`, readonly: true },
    { label: 'Website', value: org.website || '', key: 'website', type: 'text', placeholder: 'https://' },
    { label: 'Description', value: org.description || '', key: 'description', type: 'text' },
    { label: 'Data Retention (Days)', value: org.settings?.dataRetentionDays || 30, key: 'dataRetentionDays', type: 'number', min: 7, max: 365 },
    { label: 'Alerts Enabled', value: org.settings?.alertsEnabled ? 'Enabled' : 'Disabled', key: 'alertsEnabled', type: 'boolean' },
    { label: 'Timezone', value: org.settings?.timezone || 'UTC', key: 'timezone', type: 'text' },
    { label: 'Status', value: org.isActive ? 'Active' : 'Inactive', accent: true, readonly: true },
    { label: 'Created', value: org.createdAt ? new Date(org.createdAt).toLocaleDateString() : '—', readonly: true },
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
            <div className="flex items-center gap-4">
              <span className={`h-1.5 w-1.5 ${org.isActive ? 'bg-accent' : 'bg-[#c73d25]'}`} />
              <span className="font-mono text-[9px] uppercase tracking-widest text-accent font-bold">
                {org.isActive ? 'ACTIVE' : 'INACTIVE'}
              </span>
              {isAdmin && !isEditing && (
                <>
                  <div className="w-px h-4 bg-dark-panel-border mx-2" />
                  <Button variant="primary" size="sm" className="h-8" onClick={() => setIsEditing(true)}>
                    Edit Settings
                  </Button>
                </>
              )}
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
                  {isEditing && !field.readonly && field.key ? (
                    field.type === 'boolean' ? (
                      <select
                        value={formData[field.key as keyof typeof formData] ? 'true' : 'false'}
                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value === 'true' })}
                        className="w-full sm:w-1/2 border border-border bg-background px-3 py-2 font-mono text-xs outline-none focus:border-text-primary"
                      >
                        <option value="true">Enabled</option>
                        <option value="false">Disabled</option>
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        min={field.min}
                        max={field.max}
                        placeholder={field.placeholder}
                        value={formData[field.key as keyof typeof formData] as string | number}
                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                        className="w-full border border-border bg-background px-3 py-2 font-mono text-xs outline-none focus:border-text-primary"
                      />
                    )
                  ) : (
                    <span className={`font-mono text-[10px] tracking-widest font-bold ${field.accent ? 'text-accent' : 'text-text-primary'} ${!field.value && field.value !== 0 ? 'opacity-50' : ''}`}>
                      {field.value || '—'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Edit Actions */}
          {isEditing && (
            <div className="border-t border-border px-6 py-5 flex items-center justify-between bg-surface-alt">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#c73d25]">
                {updateError}
              </div>
              <div className="flex gap-4">
                <Button variant="outline" onClick={() => {
                  setIsEditing(false);
                  setUpdateError('');
                  // Reset form
                  setFormData({
                    name: org.name || '', email: org.email || '', website: org.website || '', description: org.description || '',
                    dataRetentionDays: org.settings?.dataRetentionDays || 30, alertsEnabled: org.settings?.alertsEnabled ?? true, timezone: org.settings?.timezone || 'UTC'
                  });
                }} disabled={updateProfileMutation.isPending || updateSettingsMutation.isPending}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={handleSave} disabled={updateProfileMutation.isPending || updateSettingsMutation.isPending}>
                  {(updateProfileMutation.isPending || updateSettingsMutation.isPending) ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </div>
          )}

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
