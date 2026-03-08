import { useParams } from "react-router-dom";
import { Card, Typography, Tag, Row, Col, Avatar, Spin } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { useTeam } from "../../hooks/useTeams.ts";
import { useAthletesByTeam } from "../../hooks/useAthletes.ts";
import { StatusBadge } from "../../components/ui/StatusBadge.tsx";

const { Text } = Typography;

export function TeamDetailPage() {
  const { teamId } = useParams<{ teamId: string }>();
  const { data: team, isLoading: teamLoading } = useTeam(teamId);
  const { data: athletes, isLoading: athletesLoading } = useAthletesByTeam(teamId);

  if (teamLoading) {
    return <Spin size="large" />;
  }

  if (!team) {
    return <Text>Team not found</Text>;
  }

  return (
    <div>
      <PageHeader
        title={team.name}
        breadcrumbs={[
          { label: "Teams", href: "/teams" },
          { label: team.name },
        ]}
      />

      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card title="Team Info">
            <p><Text strong>Sport: </Text><Tag color="blue">{team.sport}</Tag></p>
            <p><Text strong>Coaches: </Text>{team.coachIds.length}</p>
            <p><Text strong>Medical Staff: </Text>{team.medicalStaffIds.length}</p>
            <p><Text strong>Athletes: </Text>{team.athleteIds.length}</p>
          </Card>
        </Col>

        <Col xs={24} md={16}>
          <Card title="Athletes" loading={athletesLoading}>
            {athletes?.map((athlete) => (
              <div
                key={athlete.athleteId}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Avatar icon={<UserOutlined />} />
                  <div>
                    <Text strong>{`${athlete.firstName} ${athlete.lastName}`}</Text>
                    <br />
                    <Text type="secondary">{`${athlete.sport} - ${athlete.position}`}</Text>
                  </div>
                </div>
                <StatusBadge status={athlete.status} />
              </div>
            ))}
          </Card>
        </Col>
      </Row>
    </div>
  );
}
