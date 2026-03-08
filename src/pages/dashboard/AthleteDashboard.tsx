import { useNavigate } from "react-router-dom";
import { Row, Col, Card, Button, Typography, Tag } from "antd";
import { TrophyOutlined, MedicineBoxOutlined, UserOutlined } from "@ant-design/icons";
import { StatCard } from "../../components/ui/StatCard.tsx";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { useAuth } from "../../hooks/useAuth.ts";
import { useSessionsByAthlete } from "../../hooks/useSessions.ts";
import { useMedicalReportsByAthlete } from "../../hooks/useMedicalReports.ts";

const { Text } = Typography;

export function AthleteDashboard() {
  const navigate = useNavigate();
  const { appUser } = useAuth();
  const athleteId = appUser?.athleteId;
  const { data: sessions } = useSessionsByAthlete(athleteId);
  const { data: reports } = useMedicalReportsByAthlete(athleteId);

  const recentSessions = sessions?.slice(0, 5) ?? [];
  const recentReports = reports?.slice(0, 3) ?? [];

  return (
    <div>
      <PageHeader title="My Dashboard" />

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={8}>
          <StatCard title="Sessions" value={sessions?.length ?? 0} icon={<TrophyOutlined />} />
        </Col>
        <Col xs={8}>
          <StatCard title="Reports" value={reports?.length ?? 0} icon={<MedicineBoxOutlined />} />
        </Col>
        <Col xs={8}>
          <StatCard title="Profile" value="View" icon={<UserOutlined />} />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card
            title="Recent Sessions"
            extra={<Button type="link" onClick={() => navigate("/performance")}>View All</Button>}
          >
            {recentSessions.map((s, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: i < recentSessions.length - 1 ? "1px solid #f0f0f0" : undefined,
                }}
              >
                <Text>{s.sessionDate}</Text>
                <Tag>{s.sessionType}</Tag>
              </div>
            ))}
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card
            title="Recent Medical Reports"
            extra={<Button type="link" onClick={() => navigate("/my-medical")}>View All</Button>}
          >
            {recentReports.map((r, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: i < recentReports.length - 1 ? "1px solid #f0f0f0" : undefined,
                }}
              >
                <Text>{r.title}</Text>
                <Tag>{r.reportDate}</Tag>
              </div>
            ))}
          </Card>
        </Col>
      </Row>
    </div>
  );
}
