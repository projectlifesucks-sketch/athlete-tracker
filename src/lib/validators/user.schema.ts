import { z } from "zod";

export const userSchema = z.object({
  displayName: z.string().min(1, "Name is required"),
  role: z.enum(["admin", "coach", "medical_staff", "athlete"]),
  teamIds: z.array(z.string()).default([]),
  athleteId: z.string().optional(),
});

export type UserFormData = z.infer<typeof userSchema>;
