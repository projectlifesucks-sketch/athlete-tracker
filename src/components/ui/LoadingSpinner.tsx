import { Spin } from "antd";

interface LoadingSpinnerProps {
  tip?: string;
  fullPage?: boolean;
}

export function LoadingSpinner({ tip = "Loading...", fullPage }: LoadingSpinnerProps) {
  if (fullPage) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "60vh" }}>
        <Spin size="large" tip={tip}><div /></Spin>
      </div>
    );
  }
  return <Spin tip={tip}><div /></Spin>;
}
