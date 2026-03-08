import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Select, DatePicker, Button, Input, Card, message } from "antd";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { useTeams } from "../../hooks/useTeams.ts";
import { useAthletesByTeam } from "../../hooks/useAthletes.ts";
import { useCreateSession } from "../../hooks/useSessions.ts";
import { useAuth } from "../../hooks/useAuth.ts";
import type { SessionType } from "../../types/session.ts";
import dayjs from "dayjs";

const SESSION_TYPES: { label: string; value: SessionType }[] = [
  { label: "Speed", value: "speed" },
  { label: "Endurance", value: "endurance" },
  { label: "Strength", value: "strength" },
  { label: "Agility", value: "agility" },
  { label: "Flexibility", value: "flexibility" },
  { label: "Body Composition", value: "body_composition" },
  { label: "General", value: "general" },
];

export function SessionCreatePage() {
  const navigate = useNavigate();
  const { appUser } = useAuth();
  const { data: teams } = useTeams();
  const createSession = useCreateSession();

  const [selectedTeam, setSelectedTeam] = useState<string>();
  const { data: athletes } = useAthletesByTeam(selectedTeam);

  const [selectedAthlete, setSelectedAthlete] = useState<string>();
  const [sessionType, setSessionType] = useState<SessionType>("general");
  const [sessionDate, setSessionDate] = useState(dayjs());
  const [notes, setNotes] = useState("");

  const handleSubmit = async () => {
    if (!selectedTeam || !selectedAthlete) {
      message.error("Please select team and athlete");
      return;
    }

    try {
      await createSession.mutateAsync({
        athleteId: selectedAthlete,
        teamId: selectedTeam,
        conductedBy: appUser?.uid ?? "",
        sessionType,
        sessionDate: sessionDate.format("YYYY-MM-DD"),
        metrics: {},
        notes: notes || undefined,
      });
      message.success("Session created");
      navigate("/sessions");
    } catch {
      message.error("Failed to create session");
    }
  };

  return (
    <div>
      <PageHeader
        title="New Test Session"
        breadcrumbs={[
          { label: "Sessions", href: "/sessions" },
          { label: "New Session" },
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

          <Form.Item label="Session Type" required>
            <Select value={sessionType} onChange={setSessionType} options={SESSION_TYPES} />
          </Form.Item>

          <Form.Item label="Date" required>
            <DatePicker value={sessionDate} onChange={(d) => d && setSessionDate(d)} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item label="Notes">
            <Input.TextArea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" onClick={handleSubmit} loading={createSession.isPending}>
              Create Session
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
