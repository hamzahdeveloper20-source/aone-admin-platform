import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function PrivateRoute({ allowedRoles }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-[var(--text-secondary)]">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

export function SetupRoute() {
  const { needsSetup, loading } = useAuth();

  if (loading || needsSetup === null) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  if (!needsSetup) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export function RoleBasedRedirect() {
  const { user, loading, isAuthenticated, roleHome } = useAuth();

  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Navigate to={roleHome} replace />;
}

export function RootRedirect() {
  const { needsSetup, loading } = useAuth();
  if (loading || needsSetup === null) return null;
  if (needsSetup) return <Navigate to="/setup" replace />;
  return <Navigate to="/login" replace />;
}
