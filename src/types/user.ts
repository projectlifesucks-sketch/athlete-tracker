import type { UserRole } from "../config/roles.ts";
import type { TimestampFields } from "./common.ts";

export interface AppUser extends TimestampFields {
  uid: string;
  email: string;
  displayName: string;
  photoUrl: string | null;
  role: UserRole;
  teamIds: string[];
  athleteId?: string;
}
