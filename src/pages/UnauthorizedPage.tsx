import { useNavigate } from "react-router-dom";
import { Button, Result } from "antd";
import { ROUTES } from "../config/routes.ts";

export function UnauthorizedPage() {
  const navigate = useNavigate();

  return (
    <Result
      status="403"
      title="Unauthorized"
      subTitle="You do not have permission to access this page."
      extra={
        <Button type="primary" onClick={() => navigate(ROUTES.DASHBOARD)}>
          Back Home
        </Button>
      }
    />
  );
}
