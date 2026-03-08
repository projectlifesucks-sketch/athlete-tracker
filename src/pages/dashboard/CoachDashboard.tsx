import { useNavigate } from "react-router-dom";
import { Row, Col, Card, Button, Typography } from "antd";
import { PlusOutlined, ExperimentOutlined } from "@ant-design/icons";
import { StatCard } from "../../components/ui/StatCard.tsx";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { useTeams } from "../../hooks/useTeams.ts";
import { useAuth } from "../../hooks/useAuth.ts";

const { Text } = Typography;

export function CoachDashboard() {
  const navigate = useNavigate();
  const { appUser } = useAuth();
  const { data: teams } = useTeams();

  const myTeams = teams?.filter((t) => t.coachIds.includes(appUser?.uid ?? "")) ?? [];
  const totalAthletes = myTeams.reduce((sum, t) => sum + t.athleteIds.length, 0);

  return (
    <div>
      <PageHeader
        title="Coach Dashboard"
        actions={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate("/sessions/new")}>
            New Session
          </Button>
        }
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} md={8}>
          <StatCard title="My Teams" value={myTeams.length} icon={<ExperimentOutlined />} />
        </Col>
        <Col xs={12} md={8}>
          <StatCard title="My Athletes" value={totalAthletes} />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        {myTeams.map((team) => (
          <Col xs={24} md={12} key={team.teamId}>
            <Card
              title={team.name}
              extra={
                <Button type="link" onClick={() => navigate(`/teams/${team.teamId}`)}>
                  View
                </Button>
              }
            >
              <Text type="secondary">{team.sport}</Text>
              {team.athleteIds.slice(0, 5).map((id) => (
                <div
                  key={id}
                  style={{ padding: "4px 0" }}
                >
                  <Button type="link" onClick={() => navigate(`/athletes/${id}`)}>
                    Athlete {id.slice(0, 8)}...
                  </Button>
                </div>
              ))}
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
