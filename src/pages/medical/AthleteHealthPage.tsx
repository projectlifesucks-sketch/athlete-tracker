import { useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Timeline, Typography, Spin, Modal } from "antd";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { MedicalReportCard } from "../../components/shared/MedicalReportCard.tsx";
import { PDFViewer } from "../../components/shared/PDFViewer.tsx";
import { useAthlete } from "../../hooks/useAthletes.ts";
import { useMedicalReportsByAthlete } from "../../hooks/useMedicalReports.ts";

const { Text } = Typography;

export function AthleteHealthPage() {
  const { athleteId } = useParams<{ athleteId: string }>();
  const { data: athlete, isLoading: athleteLoading } = useAthlete(athleteId);
  const { data: reports, isLoading: reportsLoading } = useMedicalReportsByAthlete(athleteId);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  if (athleteLoading) return <Spin size="large" />;
  if (!athlete) return <Text>Athlete not found</Text>;

  return (
    <div>
      <PageHeader
        title={`${athlete.firstName} ${athlete.lastName} - Health Records`}
        breadcrumbs={[
          { label: "Medical", href: "/medical" },
          { label: `${athlete.firstName} ${athlete.lastName}` },
        ]}
      />

      <Card title="Medical Reports Timeline" loading={reportsLoading}>
        {reports && reports.length > 0 ? (
          <Timeline
            items={reports.map((r) => ({
              children: (
                <MedicalReportCard
                  key={r.reportId}
                  report={r}
                  onViewPdf={r.pdfAttachment ? () => setPdfUrl(r.pdfAttachment!) : undefined}
                />
              ),
            }))}
          />
        ) : (
          <Text type="secondary">No medical reports found</Text>
        )}
      </Card>

      <Modal
        title="PDF Viewer"
        open={!!pdfUrl}
        onCancel={() => setPdfUrl(null)}
        footer={null}
        width={800}
      >
        {pdfUrl && <PDFViewer url={pdfUrl} />}
      </Modal>
    </div>
  );
}
