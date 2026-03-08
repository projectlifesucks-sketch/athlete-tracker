import { useNavigate } from "react-router-dom";
import { Row, Col, Card, Button, Typography } from "antd";
import { MedicineBoxOutlined, UploadOutlined, FileTextOutlined } from "@ant-design/icons";
import { StatCard } from "../../components/ui/StatCard.tsx";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { useTeams } from "../../hooks/useTeams.ts";

const { Text } = Typography;

export function MedicalDashboard() {
  const navigate = useNavigate();
  const { data: teams } = useTeams();

  const totalAthletes = teams?.reduce((sum, t) => sum + t.athleteIds.length, 0) ?? 0;

  return (
    <div>
      <PageHeader title="Medical Dashboard" />

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} md={8}>
          <StatCard title="Athletes" value={totalAthletes} icon={<MedicineBoxOutlined />} />
        </Col>
        <Col xs={12} md={8}>
          <StatCard title="Reports" value="-" icon={<FileTextOutlined />} />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="Quick Actions">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Button icon={<FileTextOutlined />} onClick={() => navigate("/medical/new")} block>
                New Medical Report
              </Button>
              <Button icon={<UploadOutlined />} onClick={() => navigate("/medical/upload")} block>
                Upload PDF
              </Button>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Teams">
            {teams?.map((t) => (
              <div key={t.teamId} style={{ marginBottom: 8 }}>
                <Text strong>{t.name}</Text>
                <Text type="secondary"> - {t.athleteIds.length} athletes</Text>
              </div>
            ))}
          </Card>
        </Col>
      </Row>
    </div>
  );
}
