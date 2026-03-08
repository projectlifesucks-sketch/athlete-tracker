import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys.ts";
import {
  getSessionsByAthlete,
  getSessionsByTeam,
  getSession,
  createSession,
  updateSession,
} from "../services/session.service.ts";
import type { TestSession } from "../types/session.ts";

export function useSessionsByAthlete(athleteId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.sessions.byAthlete(athleteId!),
    queryFn: () => getSessionsByAthlete(athleteId!),
    enabled: !!athleteId,
  });
}

export function useSessionsByTeam(teamId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.sessions.byTeam(teamId!),
    queryFn: () => getSessionsByTeam(teamId!),
    enabled: !!teamId,
  });
}

export function useSession(sessionId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.sessions.detail(sessionId!),
    queryFn: () => getSession(sessionId!),
    enabled: !!sessionId,
  });
}

export function useCreateSession() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<TestSession, "sessionId" | "createdAt" | "updatedAt">) =>
      createSession(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sessions"] });
    },
  });
}

export function useUpdateSession() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      sessionId,
      data,
    }: {
      sessionId: string;
      data: Partial<Omit<TestSession, "sessionId" | "createdAt" | "updatedAt">>;
    }) => updateSession(sessionId, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sessions"] });
    },
  });
}
