import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Select, message } from "antd";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { MedicalReportForm } from "../../components/forms/MedicalReportForm.tsx";
import { useTeams } from "../../hooks/useTeams.ts";
import { useAthletesByTeam } from "../../hooks/useAthletes.ts";
import { useCreateMedicalReport } from "../../hooks/useMedicalReports.ts";
import { useAuth } from "../../hooks/useAuth.ts";
import type { MedicalReportFormData } from "../../lib/validators/medical.schema.ts";

export function MedicalEntryPage() {
  const navigate = useNavigate();
  const { appUser } = useAuth();
  const { data: teams } = useTeams();
  const createReport = useCreateMedicalReport();

  const [selectedTeam, setSelectedTeam] = useState<string>();
  const [selectedAthlete, setSelectedAthlete] = useState<string>();
  const { data: athletes } = useAthletesByTeam(selectedTeam);

  const handleSubmit = async (data: MedicalReportFormData) => {
    try {
      await createReport.mutateAsync({
        ...data,
        athleteId: selectedAthlete ?? data.athleteId,
        teamId: selectedTeam ?? data.teamId,
        uploadedBy: appUser?.uid ?? "",
      });
      message.success("Medical report created");
      navigate("/medical");
    } catch {
      message.error("Failed to create report");
    }
  };

  return (
    <div>
      <PageHeader
        title="New Medical Report"
        breadcrumbs={[
          { label: "Medical", href: "/medical" },
          { label: "New Report" },
        ]}
      />

      <Card>
        <div style={{ marginBottom: 16, display: "flex", gap: 16 }}>
          <Select
            placeholder="Select team"
            style={{ width: 250 }}
            value={selectedTeam}
            onChange={(v) => {
              setSelectedTeam(v);
              setSelectedAthlete(undefined);
            }}
            options={teams?.map((t) => ({ label: t.name, value: t.teamId })) ?? []}
          />
          <Select
            placeholder="Select athlete"
            style={{ width: 250 }}
            value={selectedAthlete}
            onChange={setSelectedAthlete}
            disabled={!selectedTeam}
            options={athletes?.map((a) => ({
              label: `${a.firstName} ${a.lastName}`,
              value: a.athleteId,
            })) ?? []}
          />
        </div>

        {selectedAthlete && selectedTeam && (
          <MedicalReportForm
            athleteId={selectedAthlete}
            teamId={selectedTeam}
            onSubmit={handleSubmit}
            loading={createReport.isPending}
          />
        )}
      </Card>
    </div>
  );
}
