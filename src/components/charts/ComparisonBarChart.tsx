import { Card } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartContainer } from "./ChartContainer.tsx";

interface ComparisonDataPoint {
  metric: string;
  athlete: number;
  teamAvg: number;
}

interface ComparisonBarChartProps {
  data: ComparisonDataPoint[];
  isLoading: boolean;
  isError: boolean;
  onRetry?: () => void;
}

export function ComparisonBarChart({ data, isLoading, isError, onRetry }: ComparisonBarChartProps) {
  return (
    <Card title="Athlete vs Team Average">
      <ChartContainer isLoading={isLoading} isEmpty={data.length === 0} isError={isError} onRetry={onRetry}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="metric" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="athlete" fill="#1677ff" name="Athlete" />
            <Bar dataKey="teamAvg" fill="#95de64" name="Team Average" />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </Card>
  );
}
