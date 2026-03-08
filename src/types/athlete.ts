import type { TimestampFields } from "./common.ts";

export type AthleteStatus = "active" | "injured" | "inactive";
export type Gender = "male" | "female" | "other";

export interface Athlete extends TimestampFields {
  athleteId: string;
  userId?: string;
  teamIds: string[];
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  sport: string;
  position: string;
  height: number;
  weight: number;
  status: AthleteStatus;
}
