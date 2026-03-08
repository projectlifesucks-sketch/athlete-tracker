import { useState, useEffect } from "react";
import { Button, Modal, Tag, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../../config/firebase.ts";
import { PageHeader } from "../../components/ui/PageHeader.tsx";
import { DataTable } from "../../components/shared/DataTable.tsx";
import { UserForm } from "../../components/forms/UserForm.tsx";
import type { AppUser } from "../../types/user.ts";
import type { z } from "zod";
import type { userSchema } from "../../lib/validators/user.schema.ts";

const ROLE_COLORS: Record<string, string> = {
  admin: "red",
  coach: "blue",
  medical_staff: "green",
  athlete: "default",
};

export function UserManagementPage() {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "users"), orderBy("displayName"));
      const snap = await getDocs(q);
      setUsers(snap.docs.map((d) => d.data() as AppUser));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = (_data: z.input<typeof userSchema>) => {
    message.info("User invitation flow not yet implemented");
    setModalOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="Users"
        actions={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
            Add User
          </Button>
        }
      />

      <DataTable
        data={users}
        columns={[
          { title: "Name", dataIndex: "displayName", key: "displayName" },
          { title: "Email", dataIndex: "email", key: "email" },
          {
            title: "Role",
            dataIndex: "role",
            key: "role",
            render: (role: string) => (
              <Tag color={ROLE_COLORS[role] ?? "default"}>{role}</Tag>
            ),
          },
          {
            title: "Teams",
            key: "teams",
            render: (_: unknown, record: AppUser) => record.teamIds.length,
          },
        ]}
        rowKey="uid"
        loading={loading}
        searchFields={["displayName" as const, "email" as const]}
      />

      <Modal title="Add User" open={modalOpen} onCancel={() => setModalOpen(false)} footer={null}>
        <UserForm onSubmit={handleCreate} />
      </Modal>
    </div>
  );
}
