import { Card, Typography, Space, Tag } from "antd";
import { TeamOutlined } from "@ant-design/icons";
import type { Team } from "../../types/team.ts";

const { Text, Title } = Typography;

interface TeamCardProps {
  team: Team;
  onClick?: () => void;
}

export function TeamCard({ team, onClick }: TeamCardProps) {
  return (
    <Card hoverable={!!onClick} onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
      <Space direction="vertical" style={{ width: "100%" }}>
        <Title level={5} style={{ margin: 0 }}>
          {team.name}
        </Title>
        <Tag color="blue">{team.sport}</Tag>
        <Space>
          <TeamOutlined />
          <Text type="secondary">
            {team.athleteIds.length} athletes, {team.coachIds.length} coaches
          </Text>
        </Space>
      </Space>
    </Card>
  );
}
