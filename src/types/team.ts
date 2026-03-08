import type { TimestampFields } from "./common.ts";

export interface Team extends TimestampFields {
  teamId: string;
  name: string;
  sport: string;
  coachIds: string[];
  medicalStaffIds: string[];
  athleteIds: string[];
  createdBy: string;
}
