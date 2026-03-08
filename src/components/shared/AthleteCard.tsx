import { Card, Avatar, Typography, Space } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { StatusBadge } from "../ui/StatusBadge.tsx";
import type { Athlete } from "../../types/athlete.ts";

const { Text, Title } = Typography;

interface AthleteCardProps {
  athlete: Athlete;
  onClick?: () => void;
}

export function AthleteCard({ athlete, onClick }: AthleteCardProps) {
  return (
    <Card hoverable={!!onClick} onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
      <Space>
        <Avatar size={48} icon={<UserOutlined />} />
        <Space direction="vertical" size={0}>
          <Title level={5} style={{ margin: 0 }}>
            {athlete.firstName} {athlete.lastName}
          </Title>
          <Text type="secondary">{athlete.sport} - {athlete.position}</Text>
          <StatusBadge status={athlete.status} />
        </Space>
      </Space>
    </Card>
  );
}
