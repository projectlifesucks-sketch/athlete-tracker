import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Select, Tag } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { DataTable } from "../../components/shared/DataTable.tsx";
import { useTeams } from "../../hooks/useTeams.ts";
import { useSessionsByTeam } from "../../hooks/useSessions.ts";
import type { TestSession } from "../../types/session.ts";

const TYPE_COLORS: Record<string, string> = {
  speed: "red",
  endurance: "blue",
  strength: "purple",
  agility: "orange",
  flexibility: "green",
  body_composition: "cyan",
  general: "default",
};

export function SessionListPage() {
  const navigate = useNavigate();
  const { data: teams } = useTeams();
  const [selectedTeam, setSelectedTeam] = useState<string>();
  const { data: sessions, isLoading } = useSessionsByTeam(selectedTeam);

  return (
    <div>
      <PageHeader
        title="Test Sessions"
        actions={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate("/sessions/new")}>
            New Session
          </Button>
        }
      />

      <div style={{ marginBottom: 16 }}>
        <Select
          placeholder="Filter by team"
          allowClear
          style={{ width: 250 }}
          value={selectedTeam}
          onChange={setSelectedTeam}
          options={teams?.map((t) => ({ label: t.name, value: t.teamId })) ?? []}
        />
      </div>

      <DataTable
        data={sessions}
        columns={[
          {
            title: "Type",
            dataIndex: "sessionType",
            key: "sessionType",
            render: (type: string) => (
              <Tag color={TYPE_COLORS[type] ?? "default"}>{type.replace("_", " ")}</Tag>
            ),
          },
          {
            title: "Date",
            dataIndex: "sessionDate",
            key: "sessionDate",
            sorter: (a: TestSession, b: TestSession) => a.sessionDate.localeCompare(b.sessionDate),
          },
          { title: "Athlete ID", dataIndex: "athleteId", key: "athleteId" },
        ]}
        rowKey="sessionId"
        loading={isLoading}
        onRow={(record) => ({
          onClick: () => navigate(`/sessions/${(record as TestSession).sessionId}`),
          style: { cursor: "pointer" },
        })}
      />
    </div>
  );
}
