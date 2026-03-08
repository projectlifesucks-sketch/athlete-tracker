import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys.ts";
import { getTeams, getTeam } from "../services/team.service.ts";

export function useTeams() {
  return useQuery({
    queryKey: queryKeys.teams.all,
    queryFn: getTeams,
  });
}

export function useTeam(teamId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.teams.detail(teamId!),
    queryFn: () => getTeam(teamId!),
    enabled: !!teamId,
  });
}
