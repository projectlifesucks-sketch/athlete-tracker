import { useState } from "react";
import { Card, Timeline, Typography, Modal } from "antd";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { MedicalReportCard } from "../../components/shared/MedicalReportCard.tsx";
import { PDFViewer } from "../../components/shared/PDFViewer.tsx";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner.tsx";
import { useAuth } from "../../hooks/useAuth.ts";
import { useMedicalReportsByAthlete } from "../../hooks/useMedicalReports.ts";

const { Text } = Typography;

export function MyMedicalPage() {
  const { appUser } = useAuth();
  const athleteId = appUser?.athleteId;
  const { data: reports, isLoading } = useMedicalReportsByAthlete(athleteId);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  if (isLoading) return <LoadingSpinner fullPage />;

  return (
    <div>
      <PageHeader title="My Medical Records" />

      <Card title="Reports Timeline">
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
          <Text type="secondary">No medical reports available</Text>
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
