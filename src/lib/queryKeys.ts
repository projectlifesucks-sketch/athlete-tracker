export const queryKeys = {
  teams: {
    all: ["teams"] as const,
    detail: (id: string) => ["teams", id] as const,
  },
  athletes: {
    byTeam: (teamId: string) => ["athletes", "byTeam", teamId] as const,
    detail: (id: string) => ["athletes", id] as const,
  },
  sessions: {
    byAthlete: (athleteId: string) =>
      ["sessions", "byAthlete", athleteId] as const,
    byTeam: (teamId: string) => ["sessions", "byTeam", teamId] as const,
    detail: (id: string) => ["sessions", id] as const,
  },
  medical: {
    reports: (athleteId: string) =>
      ["medical", "reports", athleteId] as const,
  },
  users: {
    detail: (uid: string) => ["users", uid] as const,
  },
};
