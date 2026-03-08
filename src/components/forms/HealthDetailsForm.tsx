import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, InputNumber, Input, Button, Space, Collapse } from "antd";

const optNum = z.number().positive().optional();

const healthSchema = z.object({
  vitals: z.object({
    bloodPressureSystolic: optNum,
    bloodPressureDiastolic: optNum,
    heartRate: optNum,
    temperature: optNum,
    respiratoryRate: optNum,
  }),
  bloodWork: z.object({
    hemoglobin: optNum,
    hematocrit: optNum,
    rbc: optNum,
    wbc: optNum,
  }),
  injuries: z.string().optional(),
  fitnessScore: optNum,
});

type HealthFormData = z.infer<typeof healthSchema>;

interface HealthDetailsFormProps {
  onSubmit: (data: HealthFormData) => void;
  loading?: boolean;
}

export function HealthDetailsForm({ onSubmit, loading }: HealthDetailsFormProps) {
  const { control, handleSubmit } = useForm<HealthFormData>({
    resolver: zodResolver(healthSchema),
    defaultValues: {
      vitals: {},
      bloodWork: {},
      injuries: "",
    },
  });

  const panels = [
    {
      key: "vitals",
      label: "Vitals",
      children: (
        <>
          <Form.Item label="Systolic BP (mmHg)" style={{ marginBottom: 8 }}>
            <Controller name="vitals.bloodPressureSystolic" control={control} render={({ field }) => (
              <InputNumber {...field} value={field.value as number | undefined} onChange={(v) => field.onChange(v ?? undefined)} style={{ width: "100%" }} />
            )} />
          </Form.Item>
          <Form.Item label="Diastolic BP (mmHg)" style={{ marginBottom: 8 }}>
            <Controller name="vitals.bloodPressureDiastolic" control={control} render={({ field }) => (
              <InputNumber {...field} value={field.value as number | undefined} onChange={(v) => field.onChange(v ?? undefined)} style={{ width: "100%" }} />
            )} />
          </Form.Item>
          <Form.Item label="Heart Rate (bpm)" style={{ marginBottom: 8 }}>
            <Controller name="vitals.heartRate" control={control} render={({ field }) => (
              <InputNumber {...field} value={field.value as number | undefined} onChange={(v) => field.onChange(v ?? undefined)} style={{ width: "100%" }} />
            )} />
          </Form.Item>
          <Form.Item label="Temperature (F)" style={{ marginBottom: 8 }}>
            <Controller name="vitals.temperature" control={control} render={({ field }) => (
              <InputNumber {...field} value={field.value as number | undefined} onChange={(v) => field.onChange(v ?? undefined)} style={{ width: "100%" }} />
            )} />
          </Form.Item>
          <Form.Item label="Respiratory Rate (/min)" style={{ marginBottom: 8 }}>
            <Controller name="vitals.respiratoryRate" control={control} render={({ field }) => (
              <InputNumber {...field} value={field.value as number | undefined} onChange={(v) => field.onChange(v ?? undefined)} style={{ width: "100%" }} />
            )} />
          </Form.Item>
        </>
      ),
    },
    {
      key: "bloodWork",
      label: "Blood Work",
      children: (
        <>
          <Form.Item label="Hemoglobin (g/dL)" style={{ marginBottom: 8 }}>
            <Controller name="bloodWork.hemoglobin" control={control} render={({ field }) => (
              <InputNumber {...field} value={field.value as number | undefined} onChange={(v) => field.onChange(v ?? undefined)} style={{ width: "100%" }} />
            )} />
          </Form.Item>
          <Form.Item label="Hematocrit (%)" style={{ marginBottom: 8 }}>
            <Controller name="bloodWork.hematocrit" control={control} render={({ field }) => (
              <InputNumber {...field} value={field.value as number | undefined} onChange={(v) => field.onChange(v ?? undefined)} style={{ width: "100%" }} />
            )} />
          </Form.Item>
          <Form.Item label="RBC (M/uL)" style={{ marginBottom: 8 }}>
            <Controller name="bloodWork.rbc" control={control} render={({ field }) => (
              <InputNumber {...field} value={field.value as number | undefined} onChange={(v) => field.onChange(v ?? undefined)} style={{ width: "100%" }} />
            )} />
          </Form.Item>
          <Form.Item label="WBC (K/uL)" style={{ marginBottom: 8 }}>
            <Controller name="bloodWork.wbc" control={control} render={({ field }) => (
              <InputNumber {...field} value={field.value as number | undefined} onChange={(v) => field.onChange(v ?? undefined)} style={{ width: "100%" }} />
            )} />
          </Form.Item>
        </>
      ),
    },
    {
      key: "injuries",
      label: "Injuries",
      children: (
        <Form.Item label="Injury Notes">
          <Controller name="injuries" control={control} render={({ field }) => (
            <Input.TextArea {...field} value={field.value ?? ""} rows={3} placeholder="Describe any injuries" />
          )} />
        </Form.Item>
      ),
    },
    {
      key: "fitness",
      label: "Fitness Assessment",
      children: (
        <Form.Item label="Fitness Score (1-100)">
          <Controller name="fitnessScore" control={control} render={({ field }) => (
            <InputNumber {...field} value={field.value as number | undefined} onChange={(v) => field.onChange(v ?? undefined)} min={1} max={100} style={{ width: "100%" }} />
          )} />
        </Form.Item>
      ),
    },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Form layout="vertical" component="div">
        <Collapse items={panels} defaultActiveKey={["vitals"]} />
        <Form.Item style={{ marginTop: 16 }}>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              Save Health Record
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </form>
  );
}
