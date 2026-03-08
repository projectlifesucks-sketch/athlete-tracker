import { Avatar, Button, Space, Tag, Typography } from "antd";
import { LogoutOutlined, UserOutlined } from "@ant-design/icons";
import { useAuth } from "../../hooks/useAuth.ts";

const { Text } = Typography;

export function AppHeader() {
  const { appUser, signOut } = useAuth();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
      }}
    >
      <Text strong style={{ fontSize: 18 }}>
        Athlete Tracker
      </Text>
      <Space>
        {appUser && (
          <>
            <Tag color="blue">{appUser.role}</Tag>
            <Avatar
              src={appUser.photoUrl}
              icon={!appUser.photoUrl ? <UserOutlined /> : undefined}
              size="small"
            />
            <Text>{appUser.displayName}</Text>
          </>
        )}
        <Button
          type="text"
          icon={<LogoutOutlined />}
          onClick={signOut}
        >
          Sign Out
        </Button>
      </Space>
    </div>
  );
}
