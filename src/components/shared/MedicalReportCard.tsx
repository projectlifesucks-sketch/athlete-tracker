import { Card, Typography, Space, Tag, Button } from "antd";
import { FileTextOutlined, MedicineBoxOutlined, CameraOutlined, ExperimentOutlined } from "@ant-design/icons";
import type { MedicalReport, MedicalReportType } from "../../types/medical.ts";

const { Text, Title } = Typography;

const REPORT_ICONS: Record<MedicalReportType, typeof FileTextOutlined> = {
  blood_test: ExperimentOutlined,
  imaging: CameraOutlined,
  physical_exam: MedicineBoxOutlined,
  other: FileTextOutlined,
};

const REPORT_COLORS: Record<MedicalReportType, string> = {
  blood_test: "red",
  imaging: "blue",
  physical_exam: "green",
  other: "default",
};

interface MedicalReportCardProps {
  report: MedicalReport;
  onViewPdf?: () => void;
}

export function MedicalReportCard({ report, onViewPdf }: MedicalReportCardProps) {
  const Icon = REPORT_ICONS[report.reportType];

  return (
    <Card>
      <Space>
        <Icon style={{ fontSize: 24, color: "#1677ff" }} />
        <Space direction="vertical" size={0}>
          <Title level={5} style={{ margin: 0 }}>
            {report.title}
          </Title>
          <Text type="secondary">{report.reportDate}</Text>
          <Tag color={REPORT_COLORS[report.reportType]}>
            {report.reportType.replace("_", " ")}
          </Tag>
        </Space>
      </Space>
      {report.pdfAttachment && onViewPdf && (
        <Button type="link" onClick={onViewPdf} style={{ marginTop: 8 }}>
          View PDF
        </Button>
      )}
    </Card>
  );
}
