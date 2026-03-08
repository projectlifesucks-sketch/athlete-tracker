import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys.ts";
import {
  getMedicalReportsByAthlete,
  createMedicalReport,
  updateMedicalReport,
} from "../services/medical.service.ts";
import type { MedicalReport } from "../types/medical.ts";

export function useMedicalReportsByAthlete(athleteId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.medical.reports(athleteId!),
    queryFn: () => getMedicalReportsByAthlete(athleteId!),
    enabled: !!athleteId,
  });
}

export function useCreateMedicalReport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<MedicalReport, "reportId" | "createdAt" | "updatedAt">) =>
      createMedicalReport(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["medical"] });
    },
  });
}

export function useUpdateMedicalReport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      reportId,
      data,
    }: {
      reportId: string;
      data: Partial<Omit<MedicalReport, "reportId" | "createdAt" | "updatedAt">>;
    }) => updateMedicalReport(reportId, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["medical"] });
    },
  });
}
