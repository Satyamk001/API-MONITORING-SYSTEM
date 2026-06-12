import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const LandingPage = lazy(() => import('@/pages/LandingPage'));
const ComingSoonPage = lazy(() => import('@/pages/ComingSoonPage'));

function App() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<ComingSoonPage title="Dashboard" />} />
        <Route path="/events" element={<ComingSoonPage title="Events" />} />
        <Route path="/analytics" element={<ComingSoonPage title="Analytics" />} />
        <Route path="/billing" element={<ComingSoonPage title="Billing" />} />
        <Route path="/docs" element={<ComingSoonPage title="Docs" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
