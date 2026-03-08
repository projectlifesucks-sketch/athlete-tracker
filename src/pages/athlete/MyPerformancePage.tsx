import { Row, Col, Card, Table, Tag } from "antd";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { PerformanceLineChart } from "../../components/charts/PerformanceLineChart.tsx";
import { PerformanceRadarChart } from "../../components/charts/PerformanceRadarChart.tsx";
import { useAuth } from "../../hooks/useAuth.ts";
import { useSessionsByAthlete } from "../../hooks/useSessions.ts";
import { metricDefinitions, extractMetricTimeSeries, computeDelta } from "../../utils/chartHelpers.ts";

export function MyPerformancePage() {
  const { appUser } = useAuth();
  const athleteId = appUser?.athleteId;
  const { data: sessions, isLoading, isError, refetch } = useSessionsByAthlete(athleteId);

  const deltaData = metricDefinitions
    .map((def) => {
      const series = sessions ? extractMetricTimeSeries(sessions, def.key, def.category) : [];
      if (series.length < 2) return null;
      const current = series[series.length - 1].value;
      const previous = series[series.length - 2].value;
      const delta = computeDelta(current, previous);
      const isImproved = def.higherIsBetter ? delta > 0 : delta < 0;
      return {
        key: def.key,
        metric: def.label,
        unit: def.unit,
        current,
        previous,
        delta: delta.toFixed(2),
        improved: isImproved,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const deltaColumns = [
    { title: "Metric", dataIndex: "metric", key: "metric" },
    { title: "Previous", dataIndex: "previous", key: "previous" },
    { title: "Current", dataIndex: "current", key: "current" },
    {
      title: "Change",
      dataIndex: "delta",
      key: "delta",
      render: (delta: string, record: { improved: boolean }) => (
        <Tag color={record.improved ? "green" : "red"}>{delta}</Tag>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="My Performance" />

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <PerformanceLineChart
            sessions={sessions}
            isLoading={isLoading}
            isError={isError}
            onRetry={() => refetch()}
          />
        </Col>
        <Col xs={24} lg={12}>
          <PerformanceRadarChart
            sessions={sessions}
            isLoading={isLoading}
            isError={isError}
            onRetry={() => refetch()}
          />
        </Col>
        <Col xs={24}>
          <Card title="Session-to-Session Changes">
            <Table
              dataSource={deltaData}
              columns={deltaColumns}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
