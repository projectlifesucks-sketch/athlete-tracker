import { useMemo } from "react";
import { ROLE_PERMISSIONS, type RolePermissions } from "../config/roles.ts";
import { useAuth } from "./useAuth.ts";

const NO_PERMISSIONS: RolePermissions = {
  canManageUsers: false,
  canManageTeams: false,
  canCreateSessions: false,
  canViewAllAthletes: false,
  canUploadMedical: false,
  canViewMedical: false,
  canViewOwnDataOnly: true,
};

export function useRole(): RolePermissions {
  const { role } = useAuth();
  return useMemo(
    () => (role ? ROLE_PERMISSIONS[role] : NO_PERMISSIONS),
    [role]
  );
}
