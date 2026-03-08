import { useParams } from "react-router-dom";
import { Card, Avatar, Typography, Row, Col, Spin, Space } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { StatusBadge } from "../../components/ui/StatusBadge.tsx";
import { PerformanceLineChart } from "../../components/charts/PerformanceLineChart.tsx";
import { PerformanceRadarChart } from "../../components/charts/PerformanceRadarChart.tsx";
import { BodyCompositionChart } from "../../components/charts/BodyCompositionChart.tsx";
import { useAthlete } from "../../hooks/useAthletes.ts";
import { useSessionsByAthlete } from "../../hooks/useSessions.ts";

const { Text, Title } = Typography;

export function AthleteProgressPage() {
  const { athleteId } = useParams<{ athleteId: string }>();
  const { data: athlete, isLoading: athleteLoading } = useAthlete(athleteId);
  const {
    data: sessions,
    isLoading: sessionsLoading,
    isError,
    refetch,
  } = useSessionsByAthlete(athleteId);

  if (athleteLoading) return <Spin size="large" />;
  if (!athlete) return <Text>Athlete not found</Text>;

  return (
    <div>
      <PageHeader
        title={`${athlete.firstName} ${athlete.lastName}`}
        breadcrumbs={[
          { label: "Athletes", href: "/athletes" },
          { label: `${athlete.firstName} ${athlete.lastName}` },
        ]}
      />

      <Card style={{ marginBottom: 16 }}>
        <Space>
          <Avatar size={64} icon={<UserOutlined />} />
          <div>
            <Title level={4} style={{ margin: 0 }}>
              {athlete.firstName} {athlete.lastName}
            </Title>
            <Text type="secondary">
              {athlete.sport} - {athlete.position}
            </Text>
            <br />
            <StatusBadge status={athlete.status} />
          </div>
        </Space>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <PerformanceLineChart
            sessions={sessions}
            isLoading={sessionsLoading}
            isError={isError}
            onRetry={() => refetch()}
          />
        </Col>
        <Col xs={24} lg={12}>
          <PerformanceRadarChart
            sessions={sessions}
            isLoading={sessionsLoading}
            isError={isError}
            onRetry={() => refetch()}
          />
        </Col>
        <Col xs={24}>
          <BodyCompositionChart
            sessions={sessions}
            isLoading={sessionsLoading}
            isError={isError}
            onRetry={() => refetch()}
          />
        </Col>
      </Row>
    </div>
  );
}
