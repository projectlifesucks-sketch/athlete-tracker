import { Tag } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

interface MetricBadgeProps {
  label: string;
  value: number;
  unit: string;
  delta?: number;
  higherIsBetter?: boolean;
}

export function MetricBadge({ label, value, unit, delta, higherIsBetter = true }: MetricBadgeProps) {
  const isPositive = delta !== undefined ? (higherIsBetter ? delta > 0 : delta < 0) : undefined;

  return (
    <Tag
      style={{ padding: "4px 8px", margin: 4 }}
      color={isPositive === undefined ? "default" : isPositive ? "green" : "red"}
    >
      <span style={{ fontWeight: 500 }}>{label}: </span>
      {value} {unit}
      {delta !== undefined && (
        <span style={{ marginLeft: 4 }}>
          {delta > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
          {Math.abs(delta).toFixed(1)}
        </span>
      )}
    </Tag>
  );
}
