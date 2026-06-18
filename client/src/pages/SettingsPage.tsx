import { useState } from 'react';
import { RoleGate } from '@/app/auth/AuthContext';
import SectionLabel from '@/components/shared/SectionLabel';
import RevealWrapper from '@/components/animations/RevealWrapper';
import Button from '@/components/shared/Button';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('GENERAL');

  return (
    <RoleGate allowedRoles={['super_admin']} fallback={<div className="font-mono text-xs uppercase tracking-widest text-[#c73d25] border-l-2 border-[#c73d25] pl-4">Access Denied: Root Privilege Required</div>}>
      <div className="space-y-12 pb-12">
        <RevealWrapper>
          <div>
            <SectionLabel number="07" text="SYSTEM CONFIG" />
            <div className="font-display text-5xl font-extrabold uppercase leading-[0.8] xl:text-6xl mb-4">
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
                    className={`flex-1 lg:w-full text-left px-5 py-4 font-mono text-[9px] uppercase tracking-widest transition-colors ${
                      activeTab === tab.id 
                        ? 'bg-accent text-white font-bold border-l-2 border-accent lg:border-l-0 lg:border-r-2' 
                        : 'text-dark-panel-text border-l-2 border-transparent lg:border-l-0 lg:border-r-2 hover:bg-surface-alt hover:text-text-primary'
                    }`}
                  >
                    {tab.label}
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
                    {activeTab === 'GENERAL' ? 'General Configuration' : 'Coming Soon'}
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
                      <Button variant="primary">
                        Persist Changes
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="py-12">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted border-l-2 border-border pl-4">
                      Module not yet initialized. Please check back in a future release.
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
