import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input, Select, Button, Space } from "antd";
import { userSchema } from "../../lib/validators/user.schema.ts";
import { UserRole } from "../../config/roles.ts";
import { useTeams } from "../../hooks/useTeams.ts";
import type { z } from "zod";

type UserFormValues = z.input<typeof userSchema>;

interface UserFormProps {
  initialValues?: Partial<UserFormValues>;
  onSubmit: (data: UserFormValues) => void;
  loading?: boolean;
}

export function UserForm({ initialValues, onSubmit, loading }: UserFormProps) {
  const { data: teams } = useTeams();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      displayName: "",
      role: UserRole.ATHLETE,
      teamIds: [],
      ...initialValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Form layout="vertical" component="div">
        <Form.Item
          label="Display Name"
          validateStatus={errors.displayName ? "error" : ""}
          help={errors.displayName?.message}
        >
          <Controller
            name="displayName"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Enter name" />}
          />
        </Form.Item>

        <Form.Item
          label="Role"
          validateStatus={errors.role ? "error" : ""}
          help={errors.role?.message}
        >
          <Controller
            name="role"
            control={control}
            render={({ field }) => (
              <Select {...field}>
                <Select.Option value={UserRole.ADMIN}>Admin</Select.Option>
                <Select.Option value={UserRole.COACH}>Coach</Select.Option>
                <Select.Option value={UserRole.MEDICAL_STAFF}>Medical Staff</Select.Option>
                <Select.Option value={UserRole.ATHLETE}>Athlete</Select.Option>
              </Select>
            )}
          />
        </Form.Item>

        <Form.Item
          label="Teams"
          validateStatus={errors.teamIds ? "error" : ""}
          help={errors.teamIds?.message}
        >
          <Controller
            name="teamIds"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                mode="multiple"
                placeholder="Select teams"
                options={teams?.map((t) => ({ label: t.name, value: t.teamId })) ?? []}
              />
            )}
          />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              Save
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </form>
  );
}
