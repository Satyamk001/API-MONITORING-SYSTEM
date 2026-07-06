import { useState } from 'react';
import { useAuth, RoleGate } from '@/app/auth/AuthContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useApiKeys } from '@/hooks/useApiKeys';
import { clientService } from '@/services/clientService';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Button from '@/components/shared/Button';
import Drawer from '@/components/shared/Drawer';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import { useToast } from '@/hooks/useToast';

export default function ApiKeysPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const clientId = user?.clientId;
  const { data: apiKeys, isLoading } = useApiKeys(clientId);

  const canCreate = user?.role === 'client_admin';

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [keyForm, setKeyForm] = useState({ name: '', environment: 'production', description: '' });
  const [keyFormError, setKeyFormError] = useState('');
  const [createdKey, setCreatedKey] = useState<string | null>(null);

  const [keyAction, setKeyAction] = useState<{ id: string, name: string, action: 'revoke' | 'rotate' } | null>(null);
  const [actionError, setActionError] = useState('');

  const createKeyMutation = useMutation({
    mutationFn: () => {
      if (!clientId) throw new Error('Client ID not found');
      return clientService.createApiKey(clientId, keyForm);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['apiKeys', clientId] });
      setCreatedKey(data.data?.keyValue || null);
      setKeyForm({ name: '', environment: 'production', description: '' });
      setKeyFormError('');
      toast.success('API key generated successfully');
    },
    onError: (err: any) => {
      const msg = err.errors && err.errors.length > 0
        ? err.errors.join('. ')
        : (err.message || 'Failed to create API key');
      setKeyFormError(msg);
    },
  });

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

  const actionMutation = useMutation({
    mutationFn: async ({ id, action }: { id: string, action: 'revoke' | 'rotate' }) => {
      if (!clientId) throw new Error('Client ID not found');
      if (action === 'revoke') {
        return clientService.revokeApiKey(clientId, id);
      } else {
        return clientService.rotateApiKey(clientId, id);
      }
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['apiKeys', clientId] });
      setKeyAction(null);
      setActionError('');
      
      // If rotated, show the new key in the drawer
      if (variables.action === 'rotate' && data.data?.keyValue) {
        setCreatedKey(data.data.keyValue);
        setShowCreateForm(true); // Open drawer just to show the key
        toast.success('API key rotated successfully');
      } else if (variables.action === 'revoke') {
        toast.success('API key revoked successfully');
      }
    },
    onError: (err: any) => {
      const msg = err.errors && err.errors.length > 0
        ? err.errors.join('. ')
        : (err.message || 'Failed to perform action on API key');
      setActionError(msg);
      toast.error(msg);
    }
  });

  return (
    <div className="space-y-12 pb-12">
      <RevealWrapper>
        <div>
          <SectionLabel number="07" text="KEY MANAGEMENT" />
          <div className="font-display text-5xl font-extrabold uppercase leading-[0.8] xl:text-6xl mb-4">
            <div className="text-text-primary">API</div>
            <div className="text-text-secondary">Keys<span className="text-accent">.</span></div>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
            Manage API keys for your organization's telemetry ingestion.
          </p>
        </div>
      </RevealWrapper>

      <RevealWrapper delay={0.2}>
        <div className="border border-border bg-surface">
          {/* Dark Panel Header */}
          <div className="flex flex-col md:flex-row items-center justify-between border-b border-border bg-dark-panel px-5 py-3 gap-4">
            <div className="flex items-center gap-4">
              <span className="font-mono text-[9px] uppercase tracking-widest text-dark-panel-text">
                REGISTRY // API_KEYS
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-[9px] uppercase tracking-widest text-accent">
                TOTAL KEYS: {apiKeys?.length || 0}
              </span>
              <RoleGate allowedRoles={['client_admin']}>
                <>
                  <div className="w-px h-4 bg-dark-panel-border" />
                  <Button variant="primary" size="sm" className="h-8" onClick={() => { setShowCreateForm(true); setCreatedKey(null); }}>
                    + New Key
                  </Button>
                </>
              </RoleGate>
            </div>
          </div>

          {/* API Keys Table */}
          <div className="overflow-x-auto min-h-[400px]">
            {isLoading ? (
              <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">Loading API keys...</div>
            ) : !apiKeys || apiKeys.length === 0 ? (
              <div className="flex h-64 items-center justify-center font-mono text-sm text-text-muted">
                No API keys found.{canCreate ? ' Click "+ New Key" to create one.' : ''}
              </div>
            ) : (
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border bg-surface-alt">
                    <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Name</th>
                    <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Key ID</th>
                    <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Environment</th>
                    <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Status</th>
                    <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Created</th>
                    {canCreate && (
                      <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-right">Actions</th>
                    )}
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
                      {canCreate && (
                        <td className="px-6 py-4 text-right">
                          {key.isActive !== false && (
                            <>
                              <button
                                onClick={() => setKeyAction({ id: key.keyId, name: key.name, action: 'rotate' })}
                                className="font-mono text-[9px] uppercase tracking-widest text-text-muted hover:text-accent transition-colors mr-4"
                              >
                                Rotate
                              </button>
                              <button
                                onClick={() => setKeyAction({ id: key.keyId, name: key.name, action: 'revoke' })}
                                className="font-mono text-[9px] uppercase tracking-widest text-text-muted hover:text-[#c73d25] transition-colors"
                              >
                                Revoke
                              </button>
                            </>
                          )}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </RevealWrapper>

      {canCreate && (
        <Drawer
          open={showCreateForm}
          onClose={() => { setShowCreateForm(false); setCreatedKey(null); }}
          title="GENERATE API KEY"
        >
          <div className="p-8">
            <div className="mb-8">
              <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.9] text-text-primary">
                API <span className="text-text-secondary">Key</span><span className="text-accent">.</span>
              </h2>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-widest text-text-muted leading-relaxed">
                Generate a new API key for telemetry ingestion.
              </p>
            </div>

            {createdKey && (
              <div className="mb-8 border border-accent bg-accent/5 p-4">
                <p className="font-mono text-[9px] uppercase tracking-widest text-accent mb-2 font-bold">API Key {keyAction?.action === 'rotate' ? 'Rotated' : 'Created'} — Copy It Now (shown only once)</p>
                <code className="block font-mono text-sm text-text-primary bg-background border border-border p-3 break-all select-all">
                  {createdKey}
                </code>
              </div>
            )}

            {/* Hide form if we are just showing the rotated key */}
            {!keyAction?.action && (
              <form onSubmit={handleCreateKey} className="space-y-6">
              <div className="space-y-6">
                <div>
                  <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Key Name *</label>
                  <input
                    type="text" value={keyForm.name}
                    onChange={e => setKeyForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="Production Ingestion Key"
                    className={`w-full border bg-background px-4 py-3 font-mono text-sm outline-none transition-colors ${keyFormError && !keyForm.name.trim() ? 'border-[#c73d25] focus:border-[#c73d25]' : 'border-border focus:border-text-primary'}`}
                  />
                </div>

                <div>
                  <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Environment</label>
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

                <div>
                  <label className="mb-2 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Description</label>
                  <textarea
                    value={keyForm.description}
                    onChange={e => setKeyForm(p => ({ ...p, description: e.target.value }))}
                    placeholder="Used by frontend service"
                    rows={3}
                    className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors resize-none"
                  />
                </div>
              </div>

              {keyFormError && (
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#c73d25] border-l-2 border-[#c73d25] pl-3 bg-[#c73d25]/5 py-2">
                  {keyFormError}
                </div>
              )}

              <div className="pt-6 border-t border-border flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => { setShowCreateForm(false); setCreatedKey(null); }} disabled={createKeyMutation.isPending}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={createKeyMutation.isPending}>
                  {createKeyMutation.isPending ? 'Generating...' : 'Generate Key →'}
                </Button>
              </div>
            </form>
            )}
          </div>
        </Drawer>
      )}

      <ConfirmDialog
        open={!!keyAction}
        onClose={() => { setKeyAction(null); setActionError(''); }}
        onConfirm={() => keyAction && actionMutation.mutate({ id: keyAction.id, action: keyAction.action })}
        title={keyAction?.action === 'revoke' ? 'REVOKE API KEY' : 'ROTATE API KEY'}
        message={keyAction?.action === 'revoke' 
          ? `Are you sure you want to revoke ${keyAction?.name}? Any services using this key will immediately lose access.`
          : `Are you sure you want to rotate ${keyAction?.name}? A new key value will be generated, and the old one will instantly stop working.`
        }
        confirmLabel={keyAction?.action === 'revoke' ? 'Revoke Key' : 'Rotate Key'}
        isLoading={actionMutation.isPending}
      />
    </div>
  );
}
