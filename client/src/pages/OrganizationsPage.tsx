import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { RoleGate } from '@/app/auth/AuthContext';
import { useOrganizations } from '@/hooks/useOrganizations';
import { clientService } from '@/services/clientService';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Button from '@/components/shared/Button';

export default function OrganizationsPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: orgs, isLoading, error } = useOrganizations();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', description: '', website: '' });
  const [formError, setFormError] = useState('');

  const createMutation = useMutation({
    mutationFn: () => clientService.createClient(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      setShowCreateForm(false);
      setFormData({ name: '', email: '', description: '', website: '' });
      setFormError('');
    },
    onError: (err: any) => {
      setFormError(err.message || 'Failed to create organization');
    },
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setFormError('Organization name and email are required');
      return;
    }
    setFormError('');
    createMutation.mutate();
  };

  return (
    <RoleGate allowedRoles={['super_admin']} fallback={<div className="font-mono text-xs uppercase tracking-widest text-[#c73d25] border-l-2 border-[#c73d25] pl-4">Access Denied: Root Privilege Required</div>}>
      <div className="space-y-12 pb-12">
        <RevealWrapper>
          <div>
            <SectionLabel number="06" text="CLIENT REGISTRY" />
            <div className="font-display text-5xl font-extrabold uppercase leading-[0.8] xl:text-6xl mb-4">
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
                <Button variant="primary" size="sm" className="h-8" onClick={() => setShowCreateForm(!showCreateForm)}>
                  {showCreateForm ? '✕ Cancel' : '+ New Org'}
                </Button>
              </div>
            </div>

            {/* Create Form */}
            {showCreateForm && (
              <div className="border-b border-border bg-surface-alt p-8">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2 mb-6 border-b border-border pb-4">
                    <span className="h-2 w-2 bg-accent" />
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-text-primary font-bold">Onboard New Client Organization</h3>
                  </div>

                  <form onSubmit={handleCreateSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Organization Name *</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                          placeholder="Acme Corp"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Contact Email *</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                          placeholder="admin@acme.com"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Website</label>
                        <input
                          type="url"
                          value={formData.website}
                          onChange={e => setFormData(p => ({ ...p, website: e.target.value }))}
                          placeholder="https://acme.com"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Description</label>
                        <input
                          type="text"
                          value={formData.description}
                          onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
                          placeholder="Enterprise monitoring client"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                    </div>

                    {formError && (
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#c73d25] border-l-2 border-[#c73d25] pl-3">
                        {formError}
                      </div>
                    )}

                    <div className="pt-2 border-t border-border">
                      <Button variant="primary" className="w-full sm:w-auto" disabled={createMutation.isPending}>
                        {createMutation.isPending ? 'Creating...' : 'Onboard Organization →'}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto min-h-[400px]">
              {isLoading ? (
                <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">Loading organizations...</div>
              ) : error || !orgs ? (
                <div className="flex h-64 items-center justify-center font-mono text-sm text-accent">Error loading organizations</div>
              ) : orgs.length === 0 ? (
                <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">No organizations onboarded yet. Click "+ New Org" to get started.</div>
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
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex h-1.5 w-1.5 bg-accent"></span>
                          </span>
                          <span className="font-mono text-[9px] uppercase tracking-widest text-text-primary font-bold">Stable</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => navigate(`/app/organizations/${org._id}`)}
                          className="font-mono text-[9px] uppercase tracking-widest text-text-muted hover:text-accent transition-colors"
                        >
                          Manage →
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
    </RoleGate>
  );
}
