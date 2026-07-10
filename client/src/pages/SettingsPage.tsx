import { useState } from 'react';
import { RoleGate } from '@/app/auth/AuthContext';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Button from '@/components/shared/Button';
import { useToast } from '@/hooks/useToast';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('GENERAL');
  const { toast } = useToast();
  
  const handleSaveGeneral = () => {
    // In a real implementation this would call an API
    toast.success('General platform settings updated successfully');
  };

  return (
    <RoleGate allowedRoles={['super_admin']} fallback={<div className="font-mono text-xs uppercase tracking-widest text-accent-deep">Access Denied: Root Privilege Required</div>}>
      <div className="space-y-12 pb-12">
        <RevealWrapper>
          <div>
            <SectionLabel text="SYSTEM CONFIG" />
            <div className="font-display text-4xl font-bold uppercase leading-[0.9] mb-4">
              <div className="text-text-primary">Platform</div>
              <div className="text-text-secondary">Settings<span className="text-accent">.</span></div>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
              Global configuration and platform administration.
            </p>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={0.2}>
          <div className="grid grid-cols-1 lg:grid-cols-4 border border-border bg-surface">
            {/* Left Nav */}
            <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-border bg-dark-panel">
              <div className="p-5 border-b border-dark-panel-border">
                <span className="font-mono text-[9px] uppercase tracking-widest text-dark-panel-text">
                  CONFIG // MODULES
                </span>
              </div>
              <div className="flex flex-row lg:flex-col">
                {[
                  { id: 'GENERAL', label: 'General Parameters' },
                  { id: 'SECURITY', label: 'Security Policy' },
                  { id: 'RETENTION', label: 'Data Retention' },
                  { id: 'WEBHOOKS', label: 'Webhook Registry' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 lg:w-full text-left px-5 py-4 font-mono text-[9px] uppercase tracking-widest transition-colors focus:outline-none focus:underline ${
                      activeTab === tab.id
                        ? 'bg-dark-panel-border text-white font-bold'
                        : 'text-dark-panel-text hover:text-white hover:bg-dark-panel-border/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`h-1.5 w-1.5 shrink-0 ${activeTab === tab.id ? 'bg-accent' : 'bg-transparent'}`} />
                      {tab.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-3 p-8 md:p-12">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-8 border-b border-border pb-4">
                  <span className="h-2 w-2 bg-accent" />
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-text-primary font-bold">
                    {activeTab === 'GENERAL' ? 'General Configuration' : 
                     activeTab === 'SECURITY' ? 'Security Policy' : 
                     activeTab === 'RETENTION' ? 'Data Retention' : 'Webhook Registry'}
                  </h3>
                </div>

                {activeTab === 'GENERAL' ? (
                  <div className="space-y-8">
                    <div>
                      <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Platform Name</label>
                      <input type="text" defaultValue="APIScope Core" className="w-full border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-text-primary transition-colors" />
                    </div>
                    
                    <div>
                      <label className="mb-3 block font-mono text-[9px] uppercase tracking-widest text-text-muted">Support Email</label>
                      <div className="flex border border-border bg-background focus-within:border-text-primary transition-colors">
                        <div className="flex items-center justify-center border-r border-border bg-surface-alt px-4">
                          <svg className="h-4 w-4 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                        </div>
                        <input type="email" defaultValue="support@apiscope.com" className="w-full bg-transparent px-4 py-3 font-mono text-sm outline-none" />
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button variant="primary" onClick={handleSaveGeneral}>
                        Persist Changes
                      </Button>
                    </div>
                  </div>
                ) : activeTab === 'SECURITY' ? (
                  <div className="space-y-6">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
                      Global security policies are strictly enforced at the gateway level.
                    </p>
                    <div className="border border-border bg-background p-4">
                      <div className="mb-4">
                        <label className="block font-mono text-[9px] uppercase tracking-widest text-text-muted mb-1">JWT Expiry Policy</label>
                        <div className="font-mono text-sm">24 Hours</div>
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] uppercase tracking-widest text-text-muted mb-1">Allowed CORS Origins</label>
                        <div className="font-mono text-sm">* (Wildcard in Demo Mode)</div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'RETENTION' ? (
                  <div className="space-y-6">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
                      Default data retention limits for all incoming telemetry.
                    </p>
                    <div className="border border-border bg-background p-4">
                      <div className="mb-4">
                        <label className="block font-mono text-[9px] uppercase tracking-widest text-text-muted mb-1">Raw Request Logs (MongoDB)</label>
                        <div className="font-mono text-sm">7 Days Default</div>
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] uppercase tracking-widest text-text-muted mb-1">Aggregated Metrics (PostgreSQL)</label>
                        <div className="font-mono text-sm">90 Days Default</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <span className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-[10px] uppercase tracking-widest border border-accent/20 mb-4">
                      Module Status: Planned
                    </span>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted max-w-md mx-auto">
                      The Webhook Registry will allow you to configure HTTP endpoints to receive real-time alerts for error rate spikes and system anomalies.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </RoleGate>
  );
}
