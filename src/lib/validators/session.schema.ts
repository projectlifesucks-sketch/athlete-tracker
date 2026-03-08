import { z } from "zod";

const optionalNumber = z.number().positive().optional();

export const speedMetricsSchema = z.object({
  sprint40m: optionalNumber,
  sprint100m: optionalNumber,
  flyingStart30m: optionalNumber,
});

export const enduranceMetricsSchema = z.object({
  vo2Max: optionalNumber,
  cooperTest: optionalNumber,
  beepTestLevel: optionalNumber,
  beepTestShuttle: optionalNumber,
});

export const strengthMetricsSchema = z.object({
  benchPress1RM: optionalNumber,
  squat1RM: optionalNumber,
  deadlift1RM: optionalNumber,
  gripStrength: optionalNumber,
});

export const agilityMetricsSchema = z.object({
  tTest: optionalNumber,
  illinoisTest: optionalNumber,
  proAgility: optionalNumber,
});

export const flexibilityMetricsSchema = z.object({
  sitAndReach: optionalNumber,
  shoulderFlexion: optionalNumber,
  hipFlexion: optionalNumber,
});

export const bodyCompositionMetricsSchema = z.object({
  bodyFatPercentage: optionalNumber,
  muscleMass: optionalNumber,
  bmi: optionalNumber,
});

export const sessionSchema = z.object({
  athleteId: z.string().min(1, "Athlete is required"),
  teamId: z.string().min(1, "Team is required"),
  sessionType: z.enum([
    "speed",
    "endurance",
    "strength",
    "agility",
    "flexibility",
    "body_composition",
    "general",
  ]),
  sessionDate: z.string().min(1, "Date is required"),
  notes: z.string().optional(),
  metrics: z.object({
    speed: speedMetricsSchema.optional(),
    endurance: enduranceMetricsSchema.optional(),
    strength: strengthMetricsSchema.optional(),
    agility: agilityMetricsSchema.optional(),
    flexibility: flexibilityMetricsSchema.optional(),
    bodyComposition: bodyCompositionMetricsSchema.optional(),
  }),
});

export type SessionFormData = z.infer<typeof sessionSchema>;
