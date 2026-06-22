import { useState } from 'react';
import { useAuth } from '@/app/auth/AuthContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MemberTable } from '@/components/dashboard/MemberTable';
import { useTeamMembers } from '@/hooks/useTeamMembers';
import { clientService } from '@/services/clientService';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Button from '@/components/shared/Button';

export default function TeamMembersPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<'LIST' | 'ADD'>('LIST');
  const { data, isLoading, error } = useTeamMembers(user?.clientId);

  const canAdd = user?.role === 'client_admin';

  // Form state
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'client_viewer' });
  const [formError, setFormError] = useState('');

  const createMutation = useMutation({
    mutationFn: () => {
      if (!user?.clientId) throw new Error('Client ID not found');
      return clientService.createClientUser(user.clientId, formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teamMembers', user?.clientId] });
      setActiveTab('LIST');
      setFormData({ username: '', email: '', password: '', role: 'client_viewer' });
      setFormError('');
    },
    onError: (err: any) => {
      const msg = err.errors && err.errors.length > 0
        ? err.errors.join('. ')
        : (err.message || 'Failed to provision member');
      setFormError(msg);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.username.trim() || !formData.email.trim() || !formData.password.trim()) {
      setFormError('Username, email, and password are required');
      return;
    }
    setFormError('');
    createMutation.mutate();
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <RevealWrapper>
        <div>
          <SectionLabel number="05" text="ACCESS CONTROL" />
          <div className="font-display text-5xl font-extrabold uppercase leading-[0.8] xl:text-6xl mb-4">
            <div className="text-text-primary">Team</div>
            <div className="text-text-secondary">Management<span className="text-accent">.</span></div>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
            Search and manage existing team members and their roles.
          </p>
        </div>
      </RevealWrapper>

      <RevealWrapper delay={0.2}>
        <div className="border border-border bg-surface">
          {/* Header Tabs with Dark Panel Style */}
          <div className="flex border-b border-border bg-dark-panel">
            <button
              onClick={() => setActiveTab('LIST')}
              className={`flex flex-1 items-center justify-center gap-3 px-6 py-4 font-mono text-[10px] uppercase tracking-widest transition-colors ${
                activeTab === 'LIST'
                  ? 'bg-accent text-white font-bold'
                  : 'text-dark-panel-text hover:bg-surface-alt hover:text-text-primary'
              }`}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              Identity Registry
            </button>
            {canAdd && (
              <button
                onClick={() => setActiveTab('ADD')}
                className={`flex flex-1 items-center justify-center gap-3 px-6 py-4 font-mono text-[10px] uppercase tracking-widest transition-colors ${
                  activeTab === 'ADD'
                    ? 'bg-accent text-white font-bold'
                    : 'text-dark-panel-text hover:bg-surface-alt hover:text-text-primary border-l border-dark-panel-border'
                }`}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
                Provision Member
              </button>
            )}
          </div>

          <div className="p-0">
            {activeTab === 'LIST' ? (
              isLoading ? (
                <div className="flex h-48 items-center justify-center font-mono text-sm text-text-muted">Loading team members...</div>
              ) : error || !data ? (
                <div className="flex h-48 items-center justify-center font-mono text-sm text-accent">Error loading team members</div>
              ) : data.length === 0 ? (
                <div className="flex h-48 items-center justify-center font-mono text-sm text-text-muted">No team members found. Click "Provision Member" to add one.</div>
              ) : (
                <MemberTable members={data} />
              )
            ) : (
              <div className="p-12">
                <div className="max-w-2xl border border-border bg-surface-alt p-8">
                  <div className="flex items-center gap-2 mb-8 border-b border-border pb-4">
                    <span className="h-2 w-2 bg-accent" />
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-text-primary font-bold">Initialize New Identity</h3>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Identity Handle *</label>
                        <input
                          type="text"
                          value={formData.username}
                          onChange={e => setFormData(p => ({ ...p, username: e.target.value }))}
                          placeholder="john_doe"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Email Address *</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                          placeholder="john@company.com"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Access Secret *</label>
                        <input
                          type="password"
                          value={formData.password}
                          onChange={e => setFormData(p => ({ ...p, password: e.target.value }))}
                          placeholder="••••••••"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Access Level Assignment</label>
                        <select
                          value={formData.role}
                          onChange={e => setFormData(p => ({ ...p, role: e.target.value }))}
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-[10px] uppercase tracking-widest outline-none focus:border-text-primary appearance-none transition-colors"
                        >
                          <option value="client_viewer">CLIENT VIEWER (Read Only)</option>
                          <option value="client_admin">CLIENT ADMIN (Manage Org)</option>
                        </select>
                      </div>
                    </div>

                    {formError && (
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#c73d25] border-l-2 border-[#c73d25] pl-3">{formError}</div>
                    )}
                    
                    <div className="pt-4 border-t border-border">
                      <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled={createMutation.isPending}>
                        {createMutation.isPending ? 'Provisioning...' : 'Provision Identity →'}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </RevealWrapper>
    </div>
  );
}
