import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, InputNumber, Collapse, Button, Space } from "antd";
import {
  sessionSchema,
  type SessionFormData,
} from "../../lib/validators/session.schema.ts";

interface PerformanceEntryFormProps {
  athleteId: string;
  teamId: string;
  onSubmit: (data: SessionFormData) => void;
  loading?: boolean;
}

function NumberField({
  control,
  name,
  label,
}: {
  control: ReturnType<typeof useForm<SessionFormData>>["control"];
  name: `metrics.${string}`;
  label: string;
}) {
  return (
    <Form.Item label={label} style={{ marginBottom: 8 }}>
      <Controller
        name={name as keyof SessionFormData}
        control={control}
        render={({ field }) => (
          <InputNumber
            {...field}
            value={field.value as number | undefined}
            onChange={(v) => field.onChange(v ?? undefined)}
            style={{ width: "100%" }}
            placeholder={label}
          />
        )}
      />
    </Form.Item>
  );
}

export function PerformanceEntryForm({ athleteId, teamId, onSubmit, loading }: PerformanceEntryFormProps) {
  const { control, handleSubmit } = useForm<SessionFormData>({
    resolver: zodResolver(sessionSchema),
    defaultValues: {
      athleteId,
      teamId,
      sessionType: "general",
      sessionDate: new Date().toISOString().split("T")[0],
      metrics: {},
    },
  });

  const panels = [
    {
      key: "speed",
      label: "Speed",
      children: (
        <>
          <NumberField control={control} name="metrics.speed.sprint40m" label="40m Sprint (s)" />
          <NumberField control={control} name="metrics.speed.sprint100m" label="100m Sprint (s)" />
          <NumberField control={control} name="metrics.speed.flyingStart30m" label="Flying 30m (s)" />
        </>
      ),
    },
    {
      key: "endurance",
      label: "Endurance",
      children: (
        <>
          <NumberField control={control} name="metrics.endurance.vo2Max" label="VO2 Max (ml/kg/min)" />
          <NumberField control={control} name="metrics.endurance.cooperTest" label="Cooper Test (m)" />
          <NumberField control={control} name="metrics.endurance.beepTestLevel" label="Beep Test Level" />
          <NumberField control={control} name="metrics.endurance.beepTestShuttle" label="Beep Test Shuttle" />
        </>
      ),
    },
    {
      key: "strength",
      label: "Strength",
      children: (
        <>
          <NumberField control={control} name="metrics.strength.benchPress1RM" label="Bench Press 1RM (kg)" />
          <NumberField control={control} name="metrics.strength.squat1RM" label="Squat 1RM (kg)" />
          <NumberField control={control} name="metrics.strength.deadlift1RM" label="Deadlift 1RM (kg)" />
          <NumberField control={control} name="metrics.strength.gripStrength" label="Grip Strength (kg)" />
        </>
      ),
    },
    {
      key: "agility",
      label: "Agility",
      children: (
        <>
          <NumberField control={control} name="metrics.agility.tTest" label="T-Test (s)" />
          <NumberField control={control} name="metrics.agility.illinoisTest" label="Illinois Agility (s)" />
          <NumberField control={control} name="metrics.agility.proAgility" label="Pro Agility (s)" />
        </>
      ),
    },
    {
      key: "flexibility",
      label: "Flexibility",
      children: (
        <>
          <NumberField control={control} name="metrics.flexibility.sitAndReach" label="Sit and Reach (cm)" />
          <NumberField control={control} name="metrics.flexibility.shoulderFlexion" label="Shoulder Flexion (deg)" />
          <NumberField control={control} name="metrics.flexibility.hipFlexion" label="Hip Flexion (deg)" />
        </>
      ),
    },
    {
      key: "bodyComposition",
      label: "Body Composition",
      children: (
        <>
          <NumberField control={control} name="metrics.bodyComposition.bodyFatPercentage" label="Body Fat (%)" />
          <NumberField control={control} name="metrics.bodyComposition.muscleMass" label="Muscle Mass (kg)" />
          <NumberField control={control} name="metrics.bodyComposition.bmi" label="BMI" />
        </>
      ),
    },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Form layout="vertical" component="div">
        <Collapse items={panels} defaultActiveKey={["speed"]} />
        <Form.Item style={{ marginTop: 16 }}>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              Save Metrics
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </form>
  );
}
