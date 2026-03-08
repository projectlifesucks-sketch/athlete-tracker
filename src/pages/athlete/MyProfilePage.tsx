import { Card, Descriptions, Avatar, Typography, Spin } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { StatusBadge } from "../../components/ui/StatusBadge.tsx";
import { useAuth } from "../../hooks/useAuth.ts";
import { useAthlete } from "../../hooks/useAthletes.ts";

const { Text } = Typography;

export function MyProfilePage() {
  const { appUser } = useAuth();
  const { data: athlete, isLoading } = useAthlete(appUser?.athleteId);

  if (isLoading) return <Spin size="large" />;

  return (
    <div>
      <PageHeader title="My Profile" />

      <Card>
        <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 24 }}>
          <Avatar src={appUser?.photoUrl} icon={!appUser?.photoUrl ? <UserOutlined /> : undefined} size={64} />
          <div>
            <Typography.Title level={4} style={{ margin: 0 }}>
              {appUser?.displayName}
            </Typography.Title>
            <Text type="secondary">{appUser?.email}</Text>
          </div>
        </div>

        {athlete ? (
          <Descriptions bordered column={2}>
            <Descriptions.Item label="First Name">{athlete.firstName}</Descriptions.Item>
            <Descriptions.Item label="Last Name">{athlete.lastName}</Descriptions.Item>
            <Descriptions.Item label="Date of Birth">{athlete.dateOfBirth}</Descriptions.Item>
            <Descriptions.Item label="Gender">{athlete.gender}</Descriptions.Item>
            <Descriptions.Item label="Sport">{athlete.sport}</Descriptions.Item>
            <Descriptions.Item label="Position">{athlete.position}</Descriptions.Item>
            <Descriptions.Item label="Height">{athlete.height} cm</Descriptions.Item>
            <Descriptions.Item label="Weight">{athlete.weight} kg</Descriptions.Item>
            <Descriptions.Item label="Status"><StatusBadge status={athlete.status} /></Descriptions.Item>
          </Descriptions>
        ) : (
          <Text type="secondary">No athlete profile linked to this account</Text>
        )}
      </Card>
    </div>
  );
}
