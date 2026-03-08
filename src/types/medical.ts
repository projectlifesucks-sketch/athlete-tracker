import type { TimestampFields } from "./common.ts";

export type MedicalReportType = "blood_test" | "imaging" | "physical_exam" | "other";

export interface MedicalResults {
  hemoglobin?: number;
  hematocrit?: number;
  rbc?: number;
  wbc?: number;
  platelets?: number;
  iron?: number;
  ferritin?: number;
  vitaminD?: number;
  vitaminB12?: number;
  testosterone?: number;
  cortisol?: number;
  tsh?: number;
}

export interface MedicalReport extends TimestampFields {
  reportId: string;
  athleteId: string;
  teamId: string;
  uploadedBy: string;
  reportType: MedicalReportType;
  title: string;
  reportDate: string;
  results: MedicalResults;
  pdfAttachment?: string;
  notes?: string;
}
