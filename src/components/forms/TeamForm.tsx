import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input, Button, Space } from "antd";
import { teamSchema } from "../../lib/validators/team.schema.ts";
import type { z } from "zod";

type TeamFormValues = z.input<typeof teamSchema>;

interface TeamFormProps {
  initialValues?: Partial<TeamFormValues>;
  onSubmit: (data: TeamFormValues) => void;
  loading?: boolean;
}

export function TeamForm({ initialValues, onSubmit, loading }: TeamFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TeamFormValues>({
    resolver: zodResolver(teamSchema),
    defaultValues: {
      name: "",
      sport: "",
      coachIds: [],
      medicalStaffIds: [],
      athleteIds: [],
      ...initialValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Form layout="vertical" component="div">
        <Form.Item
          label="Team Name"
          validateStatus={errors.name ? "error" : ""}
          help={errors.name?.message}
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Enter team name" />}
          />
        </Form.Item>

        <Form.Item
          label="Sport"
          validateStatus={errors.sport ? "error" : ""}
          help={errors.sport?.message}
        >
          <Controller
            name="sport"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Enter sport" />}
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
