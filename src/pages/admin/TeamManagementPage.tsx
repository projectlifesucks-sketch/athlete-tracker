import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Modal, Tag, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { DataTable } from "../../components/shared/DataTable.tsx";
import { TeamForm } from "../../components/forms/TeamForm.tsx";
import { useTeams } from "../../hooks/useTeams.ts";
import { createTeam } from "../../services/team.service.ts";
import { useAuth } from "../../hooks/useAuth.ts";
import type { Team } from "../../types/team.ts";
import type { z } from "zod";
import type { teamSchema } from "../../lib/validators/team.schema.ts";

export function TeamManagementPage() {
  const navigate = useNavigate();
  const { appUser } = useAuth();
  const { data: teams, isLoading, refetch } = useTeams();
  const [modalOpen, setModalOpen] = useState(false);
  const [creating, setCreating] = useState(false);

  const handleCreate = async (data: z.input<typeof teamSchema>) => {
    setCreating(true);
    try {
      await createTeam({
        name: data.name,
        sport: data.sport,
        coachIds: data.coachIds ?? [],
        medicalStaffIds: data.medicalStaffIds ?? [],
        athleteIds: data.athleteIds ?? [],
        createdBy: appUser?.uid ?? "",
      });
      message.success("Team created");
      setModalOpen(false);
      refetch();
    } catch {
      message.error("Failed to create team");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Teams"
        actions={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
            Create Team
          </Button>
        }
      />

      <DataTable
        data={teams}
        columns={[
          { title: "Name", dataIndex: "name", key: "name" },
          {
            title: "Sport",
            dataIndex: "sport",
            key: "sport",
            render: (sport: string) => <Tag color="blue">{sport}</Tag>,
          },
          {
            title: "Athletes",
            key: "athletes",
            render: (_: unknown, record: Team) => record.athleteIds.length,
          },
          {
            title: "Coaches",
            key: "coaches",
            render: (_: unknown, record: Team) => record.coachIds.length,
          },
        ]}
        rowKey="teamId"
        loading={isLoading}
        searchFields={["name" as const, "sport" as const]}
        onRow={(record) => ({
          onClick: () => navigate(`/teams/${(record as Team).teamId}`),
          style: { cursor: "pointer" },
        })}
      />

      <Modal
        title="Create Team"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
      >
        <TeamForm onSubmit={handleCreate} loading={creating} />
      </Modal>
    </div>
  );
}
