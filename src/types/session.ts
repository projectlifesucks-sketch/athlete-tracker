import type { TimestampFields } from "./common.ts";

export type SessionType = "speed" | "endurance" | "strength" | "agility" | "flexibility" | "body_composition" | "general";

export interface SpeedMetrics {
  sprint40m?: number;
  sprint100m?: number;
  flyingStart30m?: number;
}

export interface EnduranceMetrics {
  vo2Max?: number;
  cooperTest?: number;
  beepTestLevel?: number;
  beepTestShuttle?: number;
}

export interface StrengthMetrics {
  benchPress1RM?: number;
  squat1RM?: number;
  deadlift1RM?: number;
  gripStrength?: number;
}

export interface AgilityMetrics {
  tTest?: number;
  illinoisTest?: number;
  proAgility?: number;
}

export interface FlexibilityMetrics {
  sitAndReach?: number;
  shoulderFlexion?: number;
  hipFlexion?: number;
}

export interface BodyCompositionMetrics {
  bodyFatPercentage?: number;
  muscleMass?: number;
  bmi?: number;
}

export interface SessionMetrics {
  speed?: SpeedMetrics;
  endurance?: EnduranceMetrics;
  strength?: StrengthMetrics;
  agility?: AgilityMetrics;
  flexibility?: FlexibilityMetrics;
  bodyComposition?: BodyCompositionMetrics;
}

export interface TestSession extends TimestampFields {
  sessionId: string;
  athleteId: string;
  teamId: string;
  conductedBy: string;
  sessionType: SessionType;
  sessionDate: string;
  metrics: SessionMetrics;
  notes?: string;
}
