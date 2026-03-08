import type { TestSession, SessionMetrics } from "../types/session.ts";

export interface ChartDataPoint {
  date: string;
  value: number;
}

export interface MetricDefinition {
  key: string;
  label: string;
  unit: string;
  category: keyof SessionMetrics;
  higherIsBetter: boolean;
}

export const metricDefinitions: MetricDefinition[] = [
  { key: "sprint40m", label: "40m Sprint", unit: "s", category: "speed", higherIsBetter: false },
  { key: "sprint100m", label: "100m Sprint", unit: "s", category: "speed", higherIsBetter: false },
  { key: "flyingStart30m", label: "Flying 30m", unit: "s", category: "speed", higherIsBetter: false },
  { key: "vo2Max", label: "VO2 Max", unit: "ml/kg/min", category: "endurance", higherIsBetter: true },
  { key: "cooperTest", label: "Cooper Test", unit: "m", category: "endurance", higherIsBetter: true },
  { key: "beepTestLevel", label: "Beep Test", unit: "level", category: "endurance", higherIsBetter: true },
  { key: "benchPress1RM", label: "Bench Press", unit: "kg", category: "strength", higherIsBetter: true },
  { key: "squat1RM", label: "Squat", unit: "kg", category: "strength", higherIsBetter: true },
  { key: "deadlift1RM", label: "Deadlift", unit: "kg", category: "strength", higherIsBetter: true },
  { key: "gripStrength", label: "Grip Strength", unit: "kg", category: "strength", higherIsBetter: true },
  { key: "tTest", label: "T-Test", unit: "s", category: "agility", higherIsBetter: false },
  { key: "illinoisTest", label: "Illinois Test", unit: "s", category: "agility", higherIsBetter: false },
  { key: "proAgility", label: "Pro Agility", unit: "s", category: "agility", higherIsBetter: false },
  { key: "sitAndReach", label: "Sit & Reach", unit: "cm", category: "flexibility", higherIsBetter: true },
  { key: "shoulderFlexion", label: "Shoulder Flexion", unit: "deg", category: "flexibility", higherIsBetter: true },
  { key: "hipFlexion", label: "Hip Flexion", unit: "deg", category: "flexibility", higherIsBetter: true },
  { key: "bodyFatPercentage", label: "Body Fat", unit: "%", category: "bodyComposition", higherIsBetter: false },
  { key: "muscleMass", label: "Muscle Mass", unit: "kg", category: "bodyComposition", higherIsBetter: true },
  { key: "bmi", label: "BMI", unit: "", category: "bodyComposition", higherIsBetter: false },
];

export function extractMetricTimeSeries(
  sessions: TestSession[],
  metricKey: string,
  category: keyof SessionMetrics
): ChartDataPoint[] {
  return sessions
    .map((s) => {
      const catMetrics = s.metrics[category];
      if (!catMetrics) return null;
      const value = (catMetrics as Record<string, number | undefined>)[metricKey];
      if (value === undefined) return null;
      return { date: s.sessionDate, value };
    })
    .filter((p): p is ChartDataPoint => p !== null)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function computeDelta(current: number, previous: number): number {
  return current - previous;
}

export function normalizeMetrics(sessions: TestSession[]): Record<string, number> {
  if (sessions.length === 0) return {};
  const latest = sessions[0];
  const normalized: Record<string, number> = {};

  for (const def of metricDefinitions) {
    const catMetrics = latest.metrics[def.category];
    if (!catMetrics) continue;
    const value = (catMetrics as Record<string, number | undefined>)[def.key];
    if (value === undefined) continue;
    normalized[def.label] = value;
  }

  return normalized;
}
