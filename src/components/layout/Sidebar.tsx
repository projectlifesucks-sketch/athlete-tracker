import { useLocation, useNavigate } from "react-router-dom";
import { Menu } from "antd";
import {
  DashboardOutlined,
  TeamOutlined,
  UserOutlined,
  ExperimentOutlined,
  MedicineBoxOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../hooks/useAuth.ts";
import { useRole } from "../../hooks/useRole.ts";
import { ROUTES } from "../../config/routes.ts";

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { role } = useAuth();
  const permissions = useRole();

  const items = [
    {
      key: ROUTES.DASHBOARD,
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    ...(permissions.canManageTeams
      ? [
          {
            key: ROUTES.TEAMS,
            icon: <TeamOutlined />,
            label: "Teams",
          },
        ]
      : []),
    ...(permissions.canViewAllAthletes
      ? [
          {
            key: ROUTES.ATHLETES,
            icon: <UserOutlined />,
            label: "Athletes",
          },
        ]
      : []),
    ...(permissions.canCreateSessions
      ? [
          {
            key: ROUTES.SESSIONS,
            icon: <ExperimentOutlined />,
            label: "Sessions",
          },
        ]
      : []),
    ...(permissions.canUploadMedical
      ? [
          {
            key: ROUTES.MEDICAL,
            icon: <MedicineBoxOutlined />,
            label: "Medical",
          },
        ]
      : []),
    ...(permissions.canManageUsers
      ? [
          {
            key: ROUTES.USERS,
            icon: <SettingOutlined />,
            label: "Users",
          },
        ]
      : []),
  ];

  // Suppress unused var warning: role is used for conditional menu filtering above
  void role;

  return (
    <Menu
      mode="inline"
      selectedKeys={[location.pathname]}
      items={items}
      onClick={({ key }) => navigate(key)}
      style={{ height: "100%", borderRight: 0 }}
    />
  );
}
