import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, ProtectedRoute, RoleRoute } from '@/app/auth/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import LoginPage from '@/pages/LoginPage';
import DashboardPage from '@/pages/DashboardPage';
import TeamMembersPage from '@/pages/TeamMembersPage';
import OrganizationsPage from '@/pages/OrganizationsPage';
import OrgDetailPage from '@/pages/OrgDetailPage';
import ApiKeysPage from '@/pages/ApiKeysPage';
import OrgSettingsPage from '@/pages/OrgSettingsPage';
import SettingsPage from '@/pages/SettingsPage';
import ChatWidget from '@/components/chat/ChatWidget';
import { ToastContainer } from '@/components/shared/ToastContainer';

const LandingPage = lazy(() => import('@/pages/LandingPage'));
const ComingSoonPage = lazy(() => import('@/pages/ComingSoonPage'));
const LiveTrafficPage = lazy(() => import('@/pages/LiveTrafficPage'));
const DocsPage = lazy(() => import('@/pages/DocsPage'));
const PrivacyPage = lazy(() => import('@/pages/legal/PrivacyPage'));
const TermsPage = lazy(() => import('@/pages/legal/TermsPage'));
const DpaPage = lazy(() => import('@/pages/legal/DpaPage'));
const AcceptableUsePage = lazy(() => import('@/pages/legal/AcceptableUsePage'));

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <Routes>
          {/* Public Marketing Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/dpa" element={<DpaPage />} />
          <Route path="/acceptable-use" element={<AcceptableUsePage />} />

          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Dashboard Routes */}
          <Route path="/app" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="team-members" element={<RoleRoute allowedRoles={['client_admin']}><TeamMembersPage /></RoleRoute>} />
            <Route path="api-keys" element={<RoleRoute allowedRoles={['client_admin', 'client_viewer']}><ApiKeysPage /></RoleRoute>} />
            <Route path="org-settings" element={<RoleRoute allowedRoles={['client_admin']}><OrgSettingsPage /></RoleRoute>} />
            <Route path="organizations" element={<RoleRoute allowedRoles={['super_admin']}><OrganizationsPage /></RoleRoute>} />
            <Route path="organizations/:orgId" element={<RoleRoute allowedRoles={['super_admin']}><OrgDetailPage /></RoleRoute>} />
            <Route path="settings" element={<RoleRoute allowedRoles={['super_admin']}><SettingsPage /></RoleRoute>} />
            <Route path="live-traffic" element={<LiveTrafficPage />} />
            <Route path="documentation" element={<ComingSoonPage title="Documentation" />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <ChatWidget />
      <ToastContainer />
    </AuthProvider>
  );
}

export default App;
