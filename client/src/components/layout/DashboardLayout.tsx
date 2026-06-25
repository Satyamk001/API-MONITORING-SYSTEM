import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { TimeWindowProvider } from '@/app/TimeWindowContext';

export function DashboardLayout() {
  return (
    <TimeWindowProvider>
      <div className="min-h-screen bg-background">
        <Sidebar />
        <TopBar />
        <main className="ml-64 mt-16 p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </TimeWindowProvider>
  );
}
