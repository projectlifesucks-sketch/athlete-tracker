import { Component, type ErrorInfo, type ReactNode } from "react";
import { Alert, Button } from "antd";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Alert
          type="error"
          message="Something went wrong"
          description={this.state.error?.message}
          action={
            <Button size="small" onClick={() => this.setState({ hasError: false, error: null })}>
              Retry
            </Button>
          }
        />
      );
    }
    return this.props.children;
  }
}
