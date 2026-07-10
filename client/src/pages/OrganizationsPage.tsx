import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { RoleGate } from '@/app/auth/AuthContext';
import { useOrganizations } from '@/hooks/useOrganizations';
import { clientService } from '@/services/clientService';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Button from '@/components/shared/Button';
import Drawer from '@/components/shared/Drawer';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import { useToast } from '@/hooks/useToast';

export default function OrganizationsPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: orgs, isLoading, error } = useOrganizations();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', description: '', website: '' });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');

  const [orgToDelete, setOrgToDelete] = useState<{ id: string, name: string } | null>(null);
  const [deleteError, setDeleteError] = useState('');

  const createMutation = useMutation({
    mutationFn: () => clientService.createClient(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      setDrawerOpen(false);
      setFormData({ name: '', email: '', description: '', website: '' });
      setErrors({});
      setFormError('');
      toast.success('Organization onboarded successfully');
    },
    onError: (err: any) => {
      const msg = err.errors && err.errors.length > 0
        ? err.errors.join('. ')
        : (err.message || 'Failed to create organization');
      setFormError(msg);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => clientService.deleteClient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      setOrgToDelete(null);
      setDeleteError('');
      toast.success('Organization deleted successfully');
    },
    onError: (err: any) => {
      const msg = err.errors && err.errors.length > 0
        ? err.errors.join('. ')
        : (err.message || 'Failed to delete organization');
      setDeleteError(msg);
      toast.error(msg);
    }
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.length < 2 || formData.name.length > 100) {
      newErrors.name = 'Organization name must be 2–100 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (formData.website) {
      if (!formData.website.startsWith('http://') && !formData.website.startsWith('https://')) {
        newErrors.website = 'Enter a valid URL starting with http(s)://';
      }
    }

    if (formData.description && formData.description.length > 500) {
      newErrors.description = 'Description must be under 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setFormError('');
    createMutation.mutate();
  };

  return (
    <RoleGate allowedRoles={['super_admin']} fallback={<div className="font-mono text-xs uppercase tracking-widest text-accent-deep">Access Denied: Root Privilege Required</div>}>
      <div className="space-y-12 pb-12">
        <RevealWrapper>
          <div>
            <SectionLabel text="CLIENT REGISTRY" />
            <div className="font-display text-4xl font-bold uppercase leading-[0.9] mb-4">
              <div className="text-text-primary">Active</div>
              <div className="text-text-secondary">Organizations<span className="text-accent">.</span></div>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
              Manage client organizations and API ingestion limits.
            </p>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={0.2}>
          <div className="border border-border bg-surface">
            {/* Dark Panel Header */}
            <div className="flex flex-col md:flex-row items-center justify-between border-b border-border bg-dark-panel px-5 py-3 gap-4">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[9px] uppercase tracking-widest text-dark-panel-text">
                  REGISTRY // ORG_LIST
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[9px] uppercase tracking-widest text-accent">
                  TOTAL ORGS: {orgs?.length || 0}
                </span>
                <div className="w-px h-4 bg-dark-panel-border" />
                <Button variant="primary" size="sm" className="h-8" onClick={() => setDrawerOpen(true)}>
                  + New Org
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto min-h-[400px]">
              {isLoading ? (
                <div className="w-full animate-pulse p-6 space-y-4">
                  <div className="flex justify-between items-center border-b border-border pb-4">
                    <div className="h-2 w-24 bg-border" />
                    <div className="h-2 w-24 bg-border" />
                    <div className="h-2 w-24 bg-border" />
                  </div>
                  {[0, 1, 2, 3, 4].map(i => (
                    <div key={i} className="flex justify-between items-center py-4 border-b border-border last:border-0">
                      <div className="space-y-2">
                        <div className="h-3 w-32 bg-border" />
                        <div className="h-2 w-20 bg-border" />
                      </div>
                      <div className="h-4 w-16 bg-border" />
                      <div className="h-3 w-16 bg-border" />
                      <div className="h-3 w-12 bg-border" />
                      <div className="h-3 w-20 bg-border" />
                    </div>
                  ))}
                </div>
              ) : error || !orgs ? (
                <div className="flex h-64 flex-col items-center justify-center gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent-deep">
                    Failed to load organizations
                  </span>
                  <button
                    onClick={() => globalThis.location.reload()}
                    className="border border-border bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-text-primary hover:border-border-strong focus:outline-none focus:border-text-primary transition-colors"
                  >
                    Retry
                  </button>
                </div>
              ) : orgs.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    No organizations onboarded yet
                  </span>
                  <Button variant="outline" onClick={() => setDrawerOpen(true)}>
                    + Onboard First Org
                  </Button>
                </div>
              ) : (
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border bg-surface-alt">
                    <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Organization</th>
                    <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Routing Slug</th>
                    <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Retention Limit</th>
                    <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-center">Connection</th>
                    <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orgs.map(org => (
                    <tr key={org._id} className="border-b border-border hover:bg-surface-alt transition-colors group">
                      <td className="px-6 py-4">
                        <div className="font-mono text-[10px] text-text-primary tracking-widest font-bold">{org.name}</div>
                        <div className="font-mono text-[8px] uppercase tracking-widest text-text-muted mt-0.5">{org.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center border border-border bg-background px-2 py-1 font-mono text-[9px] text-text-muted tracking-widest">
                          /{org.slug}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-[10px] text-text-primary font-bold">{org.settings?.dataRetentionDays || 30}</span>
                        <span className="ml-1 font-mono text-[8px] uppercase tracking-widest text-text-muted">DAYS</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping bg-status-online opacity-75"></span>
                            <span className="relative inline-flex h-1.5 w-1.5 bg-status-online"></span>
                          </span>
                          <span className="font-mono text-[9px] uppercase tracking-widest text-text-primary font-bold">Stable</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => navigate(`/app/organizations/${org._id}`)}
                          className="font-mono text-[9px] uppercase tracking-widest text-text-muted hover:text-accent focus:outline-none focus:underline transition-colors ml-4"
                        >
                          Manage →
                        </button>
                        <button
                          onClick={() => setOrgToDelete({ id: org._id, name: org.name })}
                          className="font-mono text-[9px] uppercase tracking-widest text-text-muted hover:text-accent-deep focus:outline-none focus:underline transition-colors ml-4"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              )}
            </div>
          </div>
        </RevealWrapper>
      </div>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="ONBOARD ORGANIZATION"
      >
        <div className="p-8">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-bold uppercase leading-[0.9] text-text-primary">
              Client <span className="text-text-secondary">Provisioning</span><span className="text-accent">.</span>
            </h2>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-widest text-text-muted leading-relaxed">
              Create a new isolated tenant environment for client ingestion and analytics.
            </p>
          </div>

          <form onSubmit={handleCreateSubmit} className="space-y-6">
            <div className="space-y-6">
              <div>
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Organization Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => { setFormData(p => ({ ...p, name: e.target.value })); if (errors.name) setErrors(e => ({ ...e, name: '' })); }}
                  placeholder="Acme Corp"
                  className={`w-full border bg-background px-4 py-3 font-mono text-sm outline-none transition-colors ${errors.name ? 'border-accent-deep focus:border-accent-deep' : 'border-border focus:border-text-primary'}`}
                />
                {errors.name && (
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-accent-deep">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Contact Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => { setFormData(p => ({ ...p, email: e.target.value })); if (errors.email) setErrors(e => ({ ...e, email: '' })); }}
                  placeholder="admin@acme.com"
                  className={`w-full border bg-background px-4 py-3 font-mono text-sm outline-none transition-colors ${errors.email ? 'border-accent-deep focus:border-accent-deep' : 'border-border focus:border-text-primary'}`}
                />
                {errors.email && (
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-accent-deep">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Website</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={e => { setFormData(p => ({ ...p, website: e.target.value })); if (errors.website) setErrors(e => ({ ...e, website: '' })); }}
                  placeholder="https://acme.com"
                  className={`w-full border bg-background px-4 py-3 font-mono text-sm outline-none transition-colors ${errors.website ? 'border-accent-deep focus:border-accent-deep' : 'border-border focus:border-text-primary'}`}
                />
                {errors.website && (
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-accent-deep">
                    {errors.website}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Description</label>
                <textarea
                  value={formData.description}
                  onChange={e => { setFormData(p => ({ ...p, description: e.target.value })); if (errors.description) setErrors(e => ({ ...e, description: '' })); }}
                  placeholder="Enterprise monitoring client"
                  rows={3}
                  className={`w-full border bg-background px-4 py-3 font-mono text-sm outline-none transition-colors resize-none ${errors.description ? 'border-accent-deep focus:border-accent-deep' : 'border-border focus:border-text-primary'}`}
                />
                {errors.description && (
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-accent-deep">
                    {errors.description}
                  </p>
                )}
              </div>
            </div>

            {formError && (
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent-deep bg-accent-deep/5 py-2 px-3">
                {formError}
              </div>
            )}

            <div className="pt-6 border-t border-border flex justify-end gap-4">
              <Button type="button" variant="outline" onClick={() => setDrawerOpen(false)} disabled={createMutation.isPending}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" disabled={createMutation.isPending}>
                {createMutation.isPending ? 'Provisioning...' : 'Onboard Organization →'}
              </Button>
            </div>
          </form>
        </div>
      </Drawer>

      <ConfirmDialog
        open={!!orgToDelete}
        onClose={() => { setOrgToDelete(null); setDeleteError(''); }}
        onConfirm={() => orgToDelete && deleteMutation.mutate(orgToDelete.id)}
        title="DELETE ORGANIZATION"
        message={`Are you sure you want to delete ${orgToDelete?.name}? This will deactivate all associated users and revoke all API keys.`}
        confirmLabel="Delete Organization"
        isLoading={deleteMutation.isPending}
      />
    </RoleGate>
  );
}
