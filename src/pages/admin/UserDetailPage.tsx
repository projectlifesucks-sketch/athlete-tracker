import { useParams } from "react-router-dom";
import { Card, Typography, Avatar, Select, Tag, Spin, message } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { queryKeys } from "../../lib/queryKeys.ts";
import { getUser, updateUser } from "../../services/user.service.ts";
import { UserRole } from "../../config/roles.ts";

const { Text, Title } = Typography;

const ROLE_OPTIONS = [
  { label: "Admin", value: UserRole.ADMIN },
  { label: "Coach", value: UserRole.COACH },
  { label: "Medical Staff", value: UserRole.MEDICAL_STAFF },
  { label: "Athlete", value: UserRole.ATHLETE },
];

export function UserDetailPage() {
  const { userId } = useParams<{ userId: string }>();
  const { data: user, isLoading, refetch } = useQuery({
    queryKey: queryKeys.users.detail(userId!),
    queryFn: () => getUser(userId!),
    enabled: !!userId,
  });

  const handleRoleChange = async (newRole: string) => {
    if (!userId) return;
    try {
      await updateUser(userId, { role: newRole as typeof UserRole[keyof typeof UserRole] });
      message.success("Role updated");
      refetch();
    } catch {
      message.error("Failed to update role");
    }
  };

  if (isLoading) return <Spin size="large" />;
  if (!user) return <Text>User not found</Text>;

  return (
    <div>
      <PageHeader
        title={user.displayName}
        breadcrumbs={[
          { label: "Users", href: "/users" },
          { label: user.displayName },
        ]}
      />

      <Card>
        <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 24 }}>
          <Avatar src={user.photoUrl} icon={!user.photoUrl ? <UserOutlined /> : undefined} size={64} />
          <div>
            <Title level={4} style={{ margin: 0 }}>{user.displayName}</Title>
            <Text type="secondary">{user.email}</Text>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <Text strong>Current Role: </Text>
          <Tag color="blue">{user.role}</Tag>
        </div>

        <div>
          <Text strong>Change Role: </Text>
          <Select
            value={user.role}
            options={ROLE_OPTIONS}
            onChange={handleRoleChange}
            style={{ width: 200, marginLeft: 8 }}
          />
        </div>
      </Card>
    </div>
  );
}
