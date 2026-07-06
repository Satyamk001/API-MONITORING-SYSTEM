import { useState } from 'react';
import { useAuth } from '@/app/auth/AuthContext';
import { LoginResponseData } from '@/constants/demoData';

interface MemberTableProps {
  members: LoginResponseData[];
}

export function MemberTable({ members }: MemberTableProps) {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'ALL' | 'ADMINS' | 'VIEWERS'>('ALL');

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'ALL' ||
      (roleFilter === 'ADMINS' && (m.role === 'super_admin' || m.role === 'client_admin')) ||
      (roleFilter === 'VIEWERS' && m.role === 'client_viewer');
    return matchesSearch && matchesRole;
  });

  const canManage = user?.role === 'super_admin' || user?.role === 'client_admin';

  return (
    <div className="border border-border bg-surface">
      {/* Controls: Dark Panel Header */}
      <div className="flex flex-col md:flex-row items-center justify-between border-b border-border bg-dark-panel px-5 py-3 gap-4">
        <div className="flex w-full max-w-md items-center gap-4">
          <span className="font-mono text-[9px] uppercase tracking-widest text-dark-panel-text shrink-0">
            QUERY // MEMBERS
          </span>
          <div className="flex h-8 flex-1 items-center bg-background px-3 border border-dark-panel-border focus-within:border-accent transition-colors">
            <svg className="mr-2 h-3 w-3 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search by name or email..."
              className="h-full w-full bg-transparent font-mono text-[10px] text-text-primary outline-none placeholder:text-text-muted"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex h-8 bg-surface-alt border border-dark-panel-border">
          {['ALL', 'ADMINS', 'VIEWERS'].map(f => (
            <button
              key={f}
              onClick={() => setRoleFilter(f as any)}
              className={`px-4 font-mono text-[9px] uppercase tracking-widest transition-colors ${roleFilter === f ? 'bg-accent text-white font-bold' : 'text-text-muted hover:text-text-primary'
                }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto min-h-[400px]">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border bg-surface-alt">
              <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Member</th>
              <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted">Access Level</th>
              {canManage && (
                <th className="px-6 py-4 font-mono text-[9px] uppercase tracking-widest text-text-muted text-right">Action</th>
              )}
            </tr>
          </thead>
          <tbody>
            {filteredMembers.length === 0 ? (
              <tr>
                <td colSpan={canManage ? 3 : 2} className="py-24 px-8">
                  <div className="max-w-md">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-text-primary font-bold mb-2">No Records Found</p>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
                      The query returned zero matching identities in the database. Please adjust your search parameters and try again.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredMembers.map(m => (
                <tr key={m._id} className="border-b border-border last:border-0 hover:bg-surface-alt transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-dark-panel font-mono text-[10px] text-white">
                        {m.username.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-mono text-[10px] font-bold text-text-primary tracking-widest">{m.username}</div>
                        <div className="font-mono text-[8px] uppercase tracking-widest text-text-muted mt-0.5">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center border border-border bg-background px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-text-primary">
                      {m.role === 'super_admin' ? (
                        <><span className="h-1 w-1 bg-accent mr-2" />ROOT ADMIN</>
                      ) : m.role === 'client_admin' ? (
                        <><span className="h-1 w-1 bg-[#10b981] mr-2" />CLIENT ADMIN</>
                      ) : (
                        <><span className="h-1 w-1 bg-text-muted mr-2" />VIEWER</>
                      )}
                    </span>
                  </td>
                  {canManage && (
                    <td className="px-6 py-4 text-right">
                      {m.role !== 'super_admin' && m._id !== user?._id && m.clientId && (
                        <button
                          onClick={() => {
                            const newRole = m.role === 'client_admin' ? 'client_viewer' : 'client_admin';
                            if (window.confirm(`Change ${m.username} to ${newRole}?`)) {
                              import('@/services/clientService').then(mod => {
                                mod.clientService.updateClientUser(m.clientId!, m._id, { role: newRole })
                                  .then(() => window.location.reload());
                              });
                            }
                          }}
                          className="font-mono text-[9px] uppercase tracking-widest text-text-muted hover:text-accent transition-colors mr-4"
                        >
                          Toggle Role
                        </button>
                      )}
                      {m.role !== 'super_admin' && m._id !== user?._id && m.clientId && (
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to deactivate ${m.username}?`)) {
                              import('@/services/clientService').then(mod => {
                                mod.clientService.deactivateClientUser(m.clientId!, m._id)
                                  .then(() => window.location.reload());
                              });
                            }
                          }}
                          className="font-mono text-[9px] uppercase tracking-widest text-text-muted hover:text-[#c73d25] transition-colors"
                        >
                          Deactivate
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
