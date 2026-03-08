import { Skeleton, Alert, Button } from "antd";
import { EmptyState } from "../ui/EmptyState.tsx";
import type { ReactNode } from "react";

interface ChartContainerProps {
  isLoading: boolean;
  isEmpty: boolean;
  isError: boolean;
  onRetry?: () => void;
  children: ReactNode;
}

export function ChartContainer({ isLoading, isEmpty, isError, onRetry, children }: ChartContainerProps) {
  if (isLoading) {
    return <Skeleton active paragraph={{ rows: 6 }} />;
  }

  if (isError) {
    return (
      <Alert
        type="error"
        message="Failed to load chart data"
        action={onRetry && <Button size="small" onClick={onRetry}>Retry</Button>}
      />
    );
  }

  if (isEmpty) {
    return <EmptyState description="No data available for this chart" />;
  }

  return <>{children}</>;
}
