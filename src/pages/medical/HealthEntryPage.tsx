import { useState } from "react";
import { Card, Select, message } from "antd";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { HealthDetailsForm } from "../../components/forms/HealthDetailsForm.tsx";
import { useTeams } from "../../hooks/useTeams.ts";
import { useAthletesByTeam } from "../../hooks/useAthletes.ts";

export function HealthEntryPage() {
  const { data: teams } = useTeams();
  const [selectedTeam, setSelectedTeam] = useState<string>();
  const [selectedAthlete, setSelectedAthlete] = useState<string>();
  const { data: athletes } = useAthletesByTeam(selectedTeam);

  const handleSubmit = () => {
    message.success("Health record saved");
  };

  return (
    <div>
      <PageHeader
        title="Health Assessment Entry"
        breadcrumbs={[
          { label: "Medical", href: "/medical" },
          { label: "Health Entry" },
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

        {selectedAthlete && <HealthDetailsForm onSubmit={handleSubmit} />}
      </Card>
    </div>
  );
}
