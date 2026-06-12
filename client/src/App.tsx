import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const LandingPage = lazy(() => import('@/pages/LandingPage'));
const ComingSoonPage = lazy(() => import('@/pages/ComingSoonPage'));
const DocsPage = lazy(() => import('@/pages/DocsPage'));
const PrivacyPage = lazy(() => import('@/pages/legal/PrivacyPage'));
const TermsPage = lazy(() => import('@/pages/legal/TermsPage'));
const DpaPage = lazy(() => import('@/pages/legal/DpaPage'));
const AcceptableUsePage = lazy(() => import('@/pages/legal/AcceptableUsePage'));

function App() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<ComingSoonPage title="Dashboard" />} />
        <Route path="/events" element={<ComingSoonPage title="Events" />} />
        <Route path="/analytics" element={<ComingSoonPage title="Analytics" />} />
        <Route path="/billing" element={<ComingSoonPage title="Billing" />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/dpa" element={<DpaPage />} />
        <Route path="/acceptable-use" element={<AcceptableUsePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
