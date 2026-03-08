import { useState } from "react";
import { Select, Card } from "antd";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartContainer } from "./ChartContainer.tsx";
import type { TestSession } from "../../types/session.ts";
import {
  metricDefinitions,
  extractMetricTimeSeries,
} from "../../utils/chartHelpers.ts";

interface PerformanceLineChartProps {
  sessions: TestSession[] | undefined;
  isLoading: boolean;
  isError: boolean;
  onRetry?: () => void;
}

export function PerformanceLineChart({ sessions, isLoading, isError, onRetry }: PerformanceLineChartProps) {
  const [selectedMetric, setSelectedMetric] = useState(metricDefinitions[0]);

  const data = sessions
    ? extractMetricTimeSeries(sessions, selectedMetric.key, selectedMetric.category)
    : [];

  return (
    <Card
      title="Performance Over Time"
      extra={
        <Select
          value={selectedMetric.key}
          onChange={(key) => {
            const def = metricDefinitions.find((m) => m.key === key);
            if (def) setSelectedMetric(def);
          }}
          style={{ width: 200 }}
          options={metricDefinitions.map((m) => ({ label: m.label, value: m.key }))}
        />
      }
    >
      <ChartContainer isLoading={isLoading} isEmpty={data.length === 0} isError={isError} onRetry={onRetry}>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis unit={selectedMetric.unit ? ` ${selectedMetric.unit}` : ""} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#1677ff"
              name={selectedMetric.label}
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </Card>
  );
}
