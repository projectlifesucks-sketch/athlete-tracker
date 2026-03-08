import { useNavigate } from "react-router-dom";
import { Button, Result } from "antd";
import { ROUTES } from "../config/routes.ts";

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Result
      status="404"
      title="404"
      subTitle="The page you visited does not exist."
      extra={
        <Button type="primary" onClick={() => navigate(ROUTES.DASHBOARD)}>
          Back Home
        </Button>
      }
    />
  );
}
