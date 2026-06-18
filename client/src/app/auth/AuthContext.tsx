import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { LoginResponseData, demoUsers } from '@/constants/demoData';
import { authService } from '@/services/authService';

interface AuthContextType {
  user: LoginResponseData | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isDemoMode: boolean;
  login: (username: string, password?: string) => Promise<void>;
  demoLogin: (username: string) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LoginResponseData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(() => {
    return localStorage.getItem('demo_mode') === 'true';
  });

  const isAuthenticated = !!user;

  useEffect(() => {
    const loadProfile = async () => {
      try {
        // If we were in demo mode, restore demo user from localStorage
        if (isDemoMode) {
          const saved = localStorage.getItem('demo_user');
          if (saved) {
            setUser(JSON.parse(saved));
          }
          setIsLoading(false);
          return;
        }

        // Real mode: try to fetch profile from backend
        const response = await authService.getProfile();
        setUser(response.data);
      } catch (error) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, [isDemoMode]);

  // Real login — hits the backend API
  const login = async (username: string, password?: string) => {
    const response = await authService.login(username, password);
    setUser(response.data);
    setIsDemoMode(false);
    localStorage.removeItem('demo_mode');
    localStorage.removeItem('demo_user');
  };

  // Demo login — no API calls, purely local demo data
  const demoLogin = (username: string) => {
    const demoUser = demoUsers[username];
    if (!demoUser) {
      throw new Error('Invalid demo identity handle');
    }
    setUser(demoUser);
    setIsDemoMode(true);
    localStorage.setItem('demo_mode', 'true');
    localStorage.setItem('demo_user', JSON.stringify(demoUser));
  };

  const logout = async () => {
    if (!isDemoMode) {
      try {
        await authService.logout();
      } catch (error) {
        // Ignore logout errors
      }
    }
    setUser(null);
    setIsDemoMode(false);
    localStorage.removeItem('demo_mode');
    localStorage.removeItem('demo_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, isDemoMode, login, demoLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center font-mono text-sm text-text-muted">Loading profile...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

interface RoleGateProps {
  allowedRoles?: Array<'super_admin' | 'client_admin' | 'client_viewer'>;
  children: ReactNode;
  fallback?: ReactNode;
}

export function RoleGate({ allowedRoles, children, fallback = null }: RoleGateProps) {
  const { user } = useAuth();

  if (!user) {
    return <>{fallback}</>;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

export function RoleRoute({ allowedRoles, children }: { allowedRoles: Array<'super_admin' | 'client_admin' | 'client_viewer'>; children: JSX.Element }) {
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/app/dashboard" replace />;
  }

  return children;
}
