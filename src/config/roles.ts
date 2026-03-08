export const UserRole = {
  ADMIN: "admin",
  COACH: "coach",
  MEDICAL_STAFF: "medical_staff",
  ATHLETE: "athlete",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export interface RolePermissions {
  canManageUsers: boolean;
  canManageTeams: boolean;
  canCreateSessions: boolean;
  canViewAllAthletes: boolean;
  canUploadMedical: boolean;
  canViewMedical: boolean;
  canViewOwnDataOnly: boolean;
}

export const ROLE_PERMISSIONS: Record<UserRole, RolePermissions> = {
  [UserRole.ADMIN]: {
    canManageUsers: true,
    canManageTeams: true,
    canCreateSessions: true,
    canViewAllAthletes: true,
    canUploadMedical: true,
    canViewMedical: true,
    canViewOwnDataOnly: false,
  },
  [UserRole.COACH]: {
    canManageUsers: false,
    canManageTeams: true,
    canCreateSessions: true,
    canViewAllAthletes: true,
    canUploadMedical: false,
    canViewMedical: true,
    canViewOwnDataOnly: false,
  },
  [UserRole.MEDICAL_STAFF]: {
    canManageUsers: false,
    canManageTeams: false,
    canCreateSessions: false,
    canViewAllAthletes: true,
    canUploadMedical: true,
    canViewMedical: true,
    canViewOwnDataOnly: false,
  },
  [UserRole.ATHLETE]: {
    canManageUsers: false,
    canManageTeams: false,
    canCreateSessions: false,
    canViewAllAthletes: false,
    canUploadMedical: false,
    canViewMedical: true,
    canViewOwnDataOnly: true,
  },
};
