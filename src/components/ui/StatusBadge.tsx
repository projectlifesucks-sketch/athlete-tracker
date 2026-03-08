import { Tag } from "antd";
import type { AthleteStatus } from "../../types/athlete.ts";

const STATUS_CONFIG: Record<AthleteStatus, { color: string; label: string }> = {
  active: { color: "green", label: "Active" },
  injured: { color: "red", label: "Injured" },
  inactive: { color: "default", label: "Inactive" },
};

interface StatusBadgeProps {
  status: AthleteStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return <Tag color={config.color}>{config.label}</Tag>;
}
