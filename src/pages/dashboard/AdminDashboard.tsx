import { Row, Col, Card, Table, Tag } from "antd";
import { TeamOutlined, UserOutlined, TrophyOutlined, ExperimentOutlined } from "@ant-design/icons";
import { StatCard } from "../../components/ui/StatCard.tsx";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { useTeams } from "../../hooks/useTeams.ts";

export function AdminDashboard() {
  const { data: teams } = useTeams();

  const totalTeams = teams?.length ?? 0;
  const totalAthletes = teams?.reduce((sum, t) => sum + t.athleteIds.length, 0) ?? 0;
  const totalCoaches = teams?.reduce((sum, t) => sum + t.coachIds.length, 0) ?? 0;

  const recentTeams = teams?.slice(0, 5) ?? [];

  return (
    <div>
      <PageHeader title="Admin Dashboard" />

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} md={6}>
          <StatCard title="Total Teams" value={totalTeams} icon={<TeamOutlined />} />
        </Col>
        <Col xs={12} md={6}>
          <StatCard title="Total Athletes" value={totalAthletes} icon={<TrophyOutlined />} />
        </Col>
        <Col xs={12} md={6}>
          <StatCard title="Total Coaches" value={totalCoaches} icon={<UserOutlined />} />
        </Col>
        <Col xs={12} md={6}>
          <StatCard title="Sessions" value="-" icon={<ExperimentOutlined />} />
        </Col>
      </Row>

      <Card title="Recent Teams">
        <Table
          dataSource={recentTeams}
          rowKey="teamId"
          pagination={false}
          columns={[
            { title: "Name", dataIndex: "name", key: "name" },
            {
              title: "Sport",
              dataIndex: "sport",
              key: "sport",
              render: (s: string) => <Tag color="blue">{s}</Tag>,
            },
            {
              title: "Athletes",
              key: "athletes",
              render: (_: unknown, r: (typeof recentTeams)[number]) => r.athleteIds.length,
            },
          ]}
        />
      </Card>
    </div>
  );
}
