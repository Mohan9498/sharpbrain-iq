import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ENDPOINTS } from '../../router/endpoints';

export function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { session } = useAuth();
  const location = useLocation();

  if (!session) {
    return <Navigate to={ENDPOINTS.ADMIN_LOGIN} state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
