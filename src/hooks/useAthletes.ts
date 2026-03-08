import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys.ts";
import {
  getAthletesByTeam,
  getAthlete,
} from "../services/athlete.service.ts";

export function useAthletesByTeam(teamId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.athletes.byTeam(teamId!),
    queryFn: () => getAthletesByTeam(teamId!),
    enabled: !!teamId,
  });
}

export function useAthlete(athleteId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.athletes.detail(athleteId!),
    queryFn: () => getAthlete(athleteId!),
    enabled: !!athleteId,
  });
}
