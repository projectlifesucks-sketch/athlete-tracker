import { Card, Tag, Typography, Space } from "antd";
import { ExperimentOutlined } from "@ant-design/icons";
import type { TestSession } from "../../types/session.ts";

const { Text, Title } = Typography;

interface SessionCardProps {
  session: TestSession;
  onClick?: () => void;
}

export function SessionCard({ session, onClick }: SessionCardProps) {
  return (
    <Card hoverable={!!onClick} onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
      <Space>
        <ExperimentOutlined style={{ fontSize: 24, color: "#1677ff" }} />
        <Space direction="vertical" size={0}>
          <Title level={5} style={{ margin: 0 }}>
            {session.sessionType.replace("_", " ").toUpperCase()}
          </Title>
          <Text type="secondary">{session.sessionDate}</Text>
          <Tag>{session.sessionType}</Tag>
        </Space>
      </Space>
    </Card>
  );
}
