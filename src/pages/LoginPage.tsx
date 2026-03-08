import { Navigate } from "react-router-dom";
import { Card, Typography } from "antd";
import { GoogleLoginButton } from "../components/auth/GoogleLoginButton.tsx";
import { useAuth } from "../hooks/useAuth.ts";
import { ROUTES } from "../config/routes.ts";

const { Title, Text } = Typography;

export function LoginPage() {
  const { firebaseUser, loading } = useAuth();

  if (!loading && firebaseUser) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#f0f2f5",
      }}
    >
      <Card style={{ width: 400, textAlign: "center" }}>
        <Title level={3}>Athlete Tracker</Title>
        <Text type="secondary" style={{ display: "block", marginBottom: 24 }}>
          Performance monitoring and analytics platform
        </Text>
        <GoogleLoginButton />
      </Card>
    </div>
  );
}
