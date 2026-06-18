import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { demoUsers, LoginResponseData } from '@/constants/demoData';

interface AuthContextType {
  user: LoginResponseData | null;
  isAuthenticated: boolean;
  login: (username: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LoginResponseData | null>(() => {
    // Attempt to load from localStorage for persistence during demo
    const saved = localStorage.getItem('demo_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const isAuthenticated = !!user;

  const login = (username: string) => {
    // Simulate API call and set demo user state
    const demoUser = demoUsers[username];
    if (demoUser) {
      setUser(demoUser);
      localStorage.setItem('demo_user', JSON.stringify(demoUser));
    } else {
      console.error(`Demo user not found: ${username}`);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('demo_user');
  };

  // Sync state if localStorage changes from another tab
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'demo_user') {
        if (e.newValue) {
          try {
            setUser(JSON.parse(e.newValue));
          } catch (err) {}
        } else {
          setUser(null);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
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
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login page and preserve the intended destination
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
