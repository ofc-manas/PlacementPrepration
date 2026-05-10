import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ReactNode } from 'react';

export default function ProtectedRoute({ children, adminOnly = false, helperOnly = false }: { children: ReactNode; adminOnly?: boolean; helperOnly?: boolean }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  if (helperOnly && user.role !== 'helper' && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}
