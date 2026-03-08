import { Navigate, Outlet } from "react-router-dom";
import { Spin } from "antd";
import { useAuth } from "../../hooks/useAuth.ts";
import { ROUTES } from "../../config/routes.ts";

export function ProtectedRoute() {
  const { firebaseUser, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!firebaseUser) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return <Outlet />;
}
