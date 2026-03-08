import { z } from "zod";

export const teamSchema = z.object({
  name: z.string().min(1, "Team name is required"),
  sport: z.string().min(1, "Sport is required"),
  coachIds: z.array(z.string()).default([]),
  medicalStaffIds: z.array(z.string()).default([]),
  athleteIds: z.array(z.string()).default([]),
});

export type TeamFormData = z.infer<typeof teamSchema>;
