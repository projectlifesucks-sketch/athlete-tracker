import { Card, Statistic } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon?: ReactNode;
  trend?: number;
  suffix?: string;
}

export function StatCard({ title, value, icon, trend, suffix }: StatCardProps) {
  return (
    <Card>
      <Statistic
        title={title}
        value={value}
        prefix={icon}
        suffix={suffix}
        styles={trend !== undefined ? { content: { color: trend >= 0 ? "#3f8600" : "#cf1322" } } : undefined}
      />
      {trend !== undefined && (
        <span style={{ color: trend >= 0 ? "#3f8600" : "#cf1322", fontSize: 12 }}>
          {trend >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {Math.abs(trend)}%
        </span>
      )}
    </Card>
  );
}
