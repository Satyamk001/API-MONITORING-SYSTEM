import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/app/auth/AuthContext';
import { clientService } from '@/services/clientService';
import { usersResponse, demoApiKeysResponse } from '@/constants/demoData';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Button from '@/components/shared/Button';
import { MemberTable } from '@/components/dashboard/MemberTable';

type Tab = 'USERS' | 'API_KEYS' | 'ADD_USER' | 'ADD_KEY';

export default function OrgDetailPage() {
  const { orgId } = useParams<{ orgId: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isDemoMode } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('USERS');

  // User creation form
  const [userForm, setUserForm] = useState({ username: '', email: '', password: '', role: 'client_viewer' });
  const [userFormError, setUserFormError] = useState('');

  // API Key creation form
  const [keyForm, setKeyForm] = useState({ name: '', environment: 'production', description: '' });
  const [keyFormError, setKeyFormError] = useState('');
  const [createdKey, setCreatedKey] = useState<string | null>(null);

  // Fetch users
  const { data: users, isLoading: usersLoading } = useQuery({
    queryKey: ['orgUsers', orgId],
    queryFn: async () => {
      if (!orgId) throw new Error('Org ID required');
      if (isDemoMode) return usersResponse.data;
      const res = await clientService.getClientUsers(orgId);
      return res.data;
    },
    enabled: !!orgId,
  });

  // Fetch API keys
  const { data: apiKeys, isLoading: keysLoading } = useQuery({
    queryKey: ['orgApiKeys', orgId],
    queryFn: async () => {
      if (!orgId) throw new Error('Org ID required');
      if (isDemoMode) return demoApiKeysResponse.data;
      const res = await clientService.getApiKeys(orgId);
      return res.data;
    },
    enabled: !!orgId,
  });

  // Create user mutation
  const createUserMutation = useMutation({
    mutationFn: () => {
      if (!orgId) throw new Error('Org ID required');
      return clientService.createClientUser(orgId, userForm);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orgUsers', orgId] });
      setActiveTab('USERS');
      setUserForm({ username: '', email: '', password: '', role: 'client_viewer' });
      setUserFormError('');
    },
    onError: (err: any) => {
      const msg = err.errors && err.errors.length > 0
        ? err.errors.join('. ')
        : (err.message || 'Failed to create user');
      setUserFormError(msg);
    },
  });

  // Create API key mutation
  const createKeyMutation = useMutation({
    mutationFn: () => {
      if (!orgId) throw new Error('Org ID required');
      return clientService.createApiKey(orgId, keyForm);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['orgApiKeys', orgId] });
      setCreatedKey(data.data?.keyValue || null);
      setKeyForm({ name: '', environment: 'production', description: '' });
      setKeyFormError('');
    },
    onError: (err: any) => {
      const msg = err.errors && err.errors.length > 0
        ? err.errors.join('. ')
        : (err.message || 'Failed to create API key');
      setKeyFormError(msg);
    },
  });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userForm.username.trim() || !userForm.email.trim() || !userForm.password.trim()) {
      setUserFormError('Username, email, and password are required');
      return;
    }
    setUserFormError('');
    createUserMutation.mutate();
  };

  const handleCreateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyForm.name.trim()) {
      setKeyFormError('API key name is required');
      return;
    }
    setKeyFormError('');
    setCreatedKey(null);
    createKeyMutation.mutate();
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: 'USERS', label: 'Users' },
    { key: 'ADD_USER', label: '+ Add User' },
    { key: 'API_KEYS', label: 'API Keys' },
    { key: 'ADD_KEY', label: '+ Add Key' },
  ];

  return (
    <div className="space-y-12 pb-12">
      <RevealWrapper>
        <div>
          <button
            onClick={() => navigate('/app/organizations')}
            className="mb-4 font-mono text-[9px] uppercase tracking-widest text-text-muted hover:text-accent transition-colors"
          >
            ← Back to Organizations
          </button>
          <SectionLabel number="06" text="ORG MANAGEMENT" />
          <div className="font-display text-5xl font-extrabold uppercase leading-[0.8] xl:text-6xl mb-4">
            <div className="text-text-primary">Organization</div>
            <div className="text-text-secondary">Console<span className="text-accent">.</span></div>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
            ORG ID: {orgId}
          </p>
        </div>
      </RevealWrapper>

      <RevealWrapper delay={0.2}>
        <div className="border border-border bg-surface">
          {/* Tabs */}
          <div className="flex border-b border-border bg-dark-panel">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => { setActiveTab(tab.key); setCreatedKey(null); }}
                className={`flex-1 px-6 py-4 font-mono text-[10px] uppercase tracking-widest transition-colors ${
                  activeTab === tab.key
                    ? 'bg-accent text-white font-bold'
                    : 'text-dark-panel-text hover:bg-surface-alt hover:text-text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="min-h-[400px]">
            {/* USERS LIST */}
            {activeTab === 'USERS' && (
              usersLoading ? (
                <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">Loading users...</div>
              ) : !users || users.length === 0 ? (
                <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">No users found. Click "+ Add User" to create one.</div>
              ) : (
                <MemberTable members={users} />
              )
            )}

            {/* ADD USER FORM */}
            {activeTab === 'ADD_USER' && (
              <div className="p-12">
                <div className="max-w-2xl border border-border bg-surface-alt p-8">
                  <div className="flex items-center gap-2 mb-8 border-b border-border pb-4">
                    <span className="h-2 w-2 bg-accent" />
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-text-primary font-bold">Provision Client User</h3>
                  </div>
                  <form onSubmit={handleCreateUser} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Username *</label>
                        <input
                          type="text" value={userForm.username}
                          onChange={e => setUserForm(p => ({ ...p, username: e.target.value }))}
                          placeholder="john_doe"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Email *</label>
                        <input
                          type="email" value={userForm.email}
                          onChange={e => setUserForm(p => ({ ...p, email: e.target.value }))}
                          placeholder="john@acme.com"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Password *</label>
                        <input
                          type="password" value={userForm.password}
                          onChange={e => setUserForm(p => ({ ...p, password: e.target.value }))}
                          placeholder="••••••••"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Role</label>
                        <select
                          value={userForm.role}
                          onChange={e => setUserForm(p => ({ ...p, role: e.target.value }))}
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-[10px] uppercase tracking-widest outline-none focus:border-text-primary appearance-none transition-colors"
                        >
                          <option value="client_viewer">CLIENT VIEWER (Read Only)</option>
                          <option value="client_admin">CLIENT ADMIN (Manage Org)</option>
                        </select>
                      </div>
                    </div>
                    {userFormError && (
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#c73d25] border-l-2 border-[#c73d25] pl-3">{userFormError}</div>
                    )}
                    <div className="pt-4 border-t border-border">
                      <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled={createUserMutation.isPending}>
                        {createUserMutation.isPending ? 'Creating...' : 'Provision Identity →'}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* API KEYS LIST */}
            {activeTab === 'API_KEYS' && (
              keysLoading ? (
                <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">Loading API keys...</div>
              ) : !apiKeys || apiKeys.length === 0 ? (
                <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">No API keys found. Click "+ Add Key" to create one.</div>
              ) : (
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border bg-surface-alt">
                      <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Name</th>
                      <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Key ID</th>
                      <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Environment</th>
                      <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Status</th>
                      <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {apiKeys.map((key: any) => (
                      <tr key={key._id || key.keyId} className="border-b border-border hover:bg-surface-alt transition-colors">
                        <td className="px-6 py-4 font-mono text-[10px] text-text-primary tracking-widest font-bold">{key.name}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center border border-border bg-background px-2 py-1 font-mono text-[9px] text-text-muted tracking-widest">
                            {key.keyId}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">{key.environment}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className={`h-1.5 w-1.5 ${key.isActive !== false ? 'bg-accent' : 'bg-[#c73d25]'}`} />
                            <span className="font-mono text-[9px] uppercase tracking-widest text-text-primary font-bold">
                              {key.isActive !== false ? 'Active' : 'Revoked'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-mono text-[9px] tracking-widest text-text-muted">
                          {key.createdAt ? new Date(key.createdAt).toLocaleDateString() : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            )}

            {/* ADD API KEY FORM */}
            {activeTab === 'ADD_KEY' && (
              <div className="p-12">
                <div className="max-w-2xl border border-border bg-surface-alt p-8">
                  <div className="flex items-center gap-2 mb-8 border-b border-border pb-4">
                    <span className="h-2 w-2 bg-accent" />
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-text-primary font-bold">Generate API Key</h3>
                  </div>

                  {createdKey && (
                    <div className="mb-8 border border-accent bg-accent/5 p-4">
                      <p className="font-mono text-[9px] uppercase tracking-widest text-accent mb-2 font-bold">API Key Created — Copy It Now (shown only once)</p>
                      <code className="block font-mono text-sm text-text-primary bg-background border border-border p-3 break-all select-all">
                        {createdKey}
                      </code>
                    </div>
                  )}

                  <form onSubmit={handleCreateKey} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Key Name *</label>
                        <input
                          type="text" value={keyForm.name}
                          onChange={e => setKeyForm(p => ({ ...p, name: e.target.value }))}
                          placeholder="Production Ingestion Key"
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Environment</label>
                        <select
                          value={keyForm.environment}
                          onChange={e => setKeyForm(p => ({ ...p, environment: e.target.value }))}
                          className="w-full border border-border bg-background px-4 py-3 font-mono text-[10px] uppercase tracking-widest outline-none focus:border-text-primary appearance-none transition-colors"
                        >
                          <option value="production">PRODUCTION</option>
                          <option value="staging">STAGING</option>
                          <option value="development">DEVELOPMENT</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Description</label>
                      <input
                        type="text" value={keyForm.description}
                        onChange={e => setKeyForm(p => ({ ...p, description: e.target.value }))}
                        placeholder="Used by frontend service"
                        className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors"
                      />
                    </div>
                    {keyFormError && (
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#c73d25] border-l-2 border-[#c73d25] pl-3">{keyFormError}</div>
                    )}
                    <div className="pt-4 border-t border-border">
                      <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled={createKeyMutation.isPending}>
                        {createKeyMutation.isPending ? 'Generating...' : 'Generate Key →'}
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
