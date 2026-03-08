import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Select, Form, Input, Button, message } from "antd";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { PDFUploadField } from "../../components/forms/PDFUploadField.tsx";
import { useTeams } from "../../hooks/useTeams.ts";
import { useAthletesByTeam } from "../../hooks/useAthletes.ts";
import { useFileUpload } from "../../hooks/useFileUpload.ts";
import { useCreateMedicalReport } from "../../hooks/useMedicalReports.ts";
import { useAuth } from "../../hooks/useAuth.ts";

export function PDFUploadPage() {
  const navigate = useNavigate();
  const { appUser } = useAuth();
  const { data: teams } = useTeams();
  const createReport = useCreateMedicalReport();
  const { uploading, progress, error: uploadError, upload } = useFileUpload();

  const [selectedTeam, setSelectedTeam] = useState<string>();
  const [selectedAthlete, setSelectedAthlete] = useState<string>();
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const { data: athletes } = useAthletesByTeam(selectedTeam);

  const handleSubmit = async () => {
    if (!selectedTeam || !selectedAthlete || !file || !title) {
      message.error("Please fill all required fields");
      return;
    }

    try {
      const path = `medical/${selectedAthlete}/${Date.now()}_${file.name}`;
      const pdfUrl = await upload(file, path);

      await createReport.mutateAsync({
        athleteId: selectedAthlete,
        teamId: selectedTeam,
        uploadedBy: appUser?.uid ?? "",
        reportType: "other",
        title,
        reportDate: new Date().toISOString().split("T")[0],
        results: {},
        pdfAttachment: pdfUrl,
      });

      message.success("PDF uploaded and report created");
      navigate("/medical");
    } catch {
      message.error("Upload failed");
    }
  };

  return (
    <div>
      <PageHeader
        title="Upload Medical PDF"
        breadcrumbs={[
          { label: "Medical", href: "/medical" },
          { label: "Upload PDF" },
        ]}
      />

      <Card>
        <Form layout="vertical">
          <Form.Item label="Team" required>
            <Select
              placeholder="Select team"
              value={selectedTeam}
              onChange={(v) => {
                setSelectedTeam(v);
                setSelectedAthlete(undefined);
              }}
              options={teams?.map((t) => ({ label: t.name, value: t.teamId })) ?? []}
            />
          </Form.Item>

          <Form.Item label="Athlete" required>
            <Select
              placeholder="Select athlete"
              value={selectedAthlete}
              onChange={setSelectedAthlete}
              disabled={!selectedTeam}
              options={athletes?.map((a) => ({
                label: `${a.firstName} ${a.lastName}`,
                value: a.athleteId,
              })) ?? []}
            />
          </Form.Item>

          <Form.Item label="Report Title" required>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter title" />
          </Form.Item>

          <Form.Item label="PDF File" required>
            <PDFUploadField
              onFileSelected={setFile}
              uploading={uploading}
              progress={progress}
              error={uploadError}
              fileName={file?.name}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              onClick={handleSubmit}
              loading={uploading || createReport.isPending}
              disabled={!file || !title || !selectedAthlete}
            >
              Upload & Save
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
