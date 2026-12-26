import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function RequireUser({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export function RequireAdmin({ children }) {
  const { admin, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (!admin) return <Navigate to="/admin/login" replace />;
  return children;
}

export function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center font-body text-ink/50">
      Loading…
    </div>
  );
}
