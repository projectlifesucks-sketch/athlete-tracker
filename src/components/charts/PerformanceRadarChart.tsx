import { Card } from "antd";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { ChartContainer } from "./ChartContainer.tsx";
import type { TestSession } from "../../types/session.ts";
import { normalizeMetrics } from "../../utils/chartHelpers.ts";

interface PerformanceRadarChartProps {
  sessions: TestSession[] | undefined;
  isLoading: boolean;
  isError: boolean;
  onRetry?: () => void;
}

export function PerformanceRadarChart({ sessions, isLoading, isError, onRetry }: PerformanceRadarChartProps) {
  const normalized = sessions ? normalizeMetrics(sessions) : {};
  const data = Object.entries(normalized).map(([label, value]) => ({
    metric: label,
    value,
  }));

  return (
    <Card title="Performance Radar (Latest Session)">
      <ChartContainer isLoading={isLoading} isEmpty={data.length === 0} isError={isError} onRetry={onRetry}>
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={data}>
            <PolarGrid />
            <PolarAngleAxis dataKey="metric" />
            <PolarRadiusAxis />
            <Tooltip />
            <Radar
              name="Metrics"
              dataKey="value"
              stroke="#1677ff"
              fill="#1677ff"
              fillOpacity={0.3}
            />
          </RadarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </Card>
  );
}
