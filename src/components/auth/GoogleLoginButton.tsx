import { useState } from "react";
import { Button, message } from "antd";
import { GoogleOutlined } from "@ant-design/icons";
import { useAuth } from "../../hooks/useAuth.ts";

export function GoogleLoginButton() {
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      await signIn();
    } catch {
      message.error("Sign in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="primary"
      icon={<GoogleOutlined />}
      size="large"
      loading={loading}
      onClick={handleClick}
      block
    >
      Sign in with Google
    </Button>
  );
}
