import { Card } from "antd";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartContainer } from "./ChartContainer.tsx";
import type { TestSession } from "../../types/session.ts";

interface BodyCompositionChartProps {
  sessions: TestSession[] | undefined;
  isLoading: boolean;
  isError: boolean;
  onRetry?: () => void;
}

export function BodyCompositionChart({ sessions, isLoading, isError, onRetry }: BodyCompositionChartProps) {
  const data = (sessions ?? [])
    .filter((s) => s.metrics.bodyComposition)
    .map((s) => ({
      date: s.sessionDate,
      bodyFat: s.metrics.bodyComposition?.bodyFatPercentage,
      muscleMass: s.metrics.bodyComposition?.muscleMass,
      bmi: s.metrics.bodyComposition?.bmi,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <Card title="Body Composition Trends">
      <ChartContainer isLoading={isLoading} isEmpty={data.length === 0} isError={isError} onRetry={onRetry}>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="bodyFat" stroke="#ff4d4f" fill="#ff4d4f" fillOpacity={0.2} name="Body Fat %" />
            <Area type="monotone" dataKey="muscleMass" stroke="#1677ff" fill="#1677ff" fillOpacity={0.2} name="Muscle Mass (kg)" />
            <Area type="monotone" dataKey="bmi" stroke="#faad14" fill="#faad14" fillOpacity={0.2} name="BMI" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </Card>
  );
}
