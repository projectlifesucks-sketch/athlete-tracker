import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.ts";
import { ROUTES } from "../../config/routes.ts";
import type { UserRole } from "../../config/roles.ts";

interface RoleGuardProps {
  allowedRoles: UserRole[];
}

export function RoleGuard({ allowedRoles }: RoleGuardProps) {
  const { role } = useAuth();

  if (!role || !allowedRoles.includes(role)) {
    return <Navigate to={ROUTES.UNAUTHORIZED} replace />;
  }

  return <Outlet />;
}
