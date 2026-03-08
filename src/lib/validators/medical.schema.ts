import { z } from "zod";

const optionalNumber = z.number().positive().optional();

export const medicalResultsSchema = z.object({
  hemoglobin: optionalNumber,
  hematocrit: optionalNumber,
  rbc: optionalNumber,
  wbc: optionalNumber,
  platelets: optionalNumber,
  iron: optionalNumber,
  ferritin: optionalNumber,
  vitaminD: optionalNumber,
  vitaminB12: optionalNumber,
  testosterone: optionalNumber,
  cortisol: optionalNumber,
  tsh: optionalNumber,
});

export const medicalReportSchema = z.object({
  athleteId: z.string().min(1, "Athlete is required"),
  teamId: z.string().min(1, "Team is required"),
  reportType: z.enum(["blood_test", "imaging", "physical_exam", "other"]),
  title: z.string().min(1, "Title is required"),
  reportDate: z.string().min(1, "Date is required"),
  results: medicalResultsSchema,
  notes: z.string().optional(),
});

export type MedicalReportFormData = z.infer<typeof medicalReportSchema>;
