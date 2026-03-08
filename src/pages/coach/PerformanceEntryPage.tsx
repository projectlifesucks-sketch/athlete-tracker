import { useParams } from "react-router-dom";
import { Card, Spin, Typography, message } from "antd";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { PerformanceEntryForm } from "../../components/forms/PerformanceEntryForm.tsx";
import { useSession, useUpdateSession } from "../../hooks/useSessions.ts";
import type { SessionFormData } from "../../lib/validators/session.schema.ts";

const { Text } = Typography;

export function PerformanceEntryPage() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { data: session, isLoading } = useSession(sessionId);
  const updateSession = useUpdateSession();

  const handleSubmit = async (data: SessionFormData) => {
    if (!sessionId) return;
    try {
      await updateSession.mutateAsync({
        sessionId,
        data: { metrics: data.metrics },
      });
      message.success("Metrics saved");
    } catch {
      message.error("Failed to save metrics");
    }
  };

  if (isLoading) return <Spin size="large" />;
  if (!session) return <Text>Session not found</Text>;

  return (
    <div>
      <PageHeader
        title="Performance Entry"
        breadcrumbs={[
          { label: "Sessions", href: "/sessions" },
          { label: "Performance Entry" },
        ]}
      />

      <Card title={`Session: ${session.sessionType} - ${session.sessionDate}`}>
        <PerformanceEntryForm
          athleteId={session.athleteId}
          teamId={session.teamId}
          onSubmit={handleSubmit}
          loading={updateSession.isPending}
        />
      </Card>
    </div>
  );
}
