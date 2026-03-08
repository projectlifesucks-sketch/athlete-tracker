import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input, Select, DatePicker, InputNumber, Button, Space, Collapse } from "antd";
import {
  medicalReportSchema,
  type MedicalReportFormData,
} from "../../lib/validators/medical.schema.ts";
import dayjs from "dayjs";

interface MedicalReportFormProps {
  athleteId?: string;
  teamId?: string;
  onSubmit: (data: MedicalReportFormData) => void;
  loading?: boolean;
}

export function MedicalReportForm({ athleteId, teamId, onSubmit, loading }: MedicalReportFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<MedicalReportFormData>({
    resolver: zodResolver(medicalReportSchema),
    defaultValues: {
      athleteId: athleteId ?? "",
      teamId: teamId ?? "",
      reportType: "blood_test",
      title: "",
      reportDate: new Date().toISOString().split("T")[0],
      results: {},
    },
  });

  const resultFields = [
    { name: "hemoglobin" as const, label: "Hemoglobin (g/dL)" },
    { name: "hematocrit" as const, label: "Hematocrit (%)" },
    { name: "rbc" as const, label: "RBC (M/uL)" },
    { name: "wbc" as const, label: "WBC (K/uL)" },
    { name: "platelets" as const, label: "Platelets (K/uL)" },
    { name: "iron" as const, label: "Iron (ug/dL)" },
    { name: "ferritin" as const, label: "Ferritin (ng/mL)" },
    { name: "vitaminD" as const, label: "Vitamin D (ng/mL)" },
    { name: "vitaminB12" as const, label: "Vitamin B12 (pg/mL)" },
    { name: "testosterone" as const, label: "Testosterone (ng/dL)" },
    { name: "cortisol" as const, label: "Cortisol (ug/dL)" },
    { name: "tsh" as const, label: "TSH (mIU/L)" },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Form layout="vertical" component="div">
        <Form.Item
          label="Report Type"
          validateStatus={errors.reportType ? "error" : ""}
          help={errors.reportType?.message}
        >
          <Controller
            name="reportType"
            control={control}
            render={({ field }) => (
              <Select {...field}>
                <Select.Option value="blood_test">Blood Test</Select.Option>
                <Select.Option value="imaging">Imaging</Select.Option>
                <Select.Option value="physical_exam">Physical Exam</Select.Option>
                <Select.Option value="other">Other</Select.Option>
              </Select>
            )}
          />
        </Form.Item>

        <Form.Item
          label="Title"
          validateStatus={errors.title ? "error" : ""}
          help={errors.title?.message}
        >
          <Controller
            name="title"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Report title" />}
          />
        </Form.Item>

        <Form.Item label="Report Date">
          <Controller
            name="reportDate"
            control={control}
            render={({ field }) => (
              <DatePicker
                value={field.value ? dayjs(field.value) : null}
                onChange={(d) => field.onChange(d?.format("YYYY-MM-DD") ?? "")}
                style={{ width: "100%" }}
              />
            )}
          />
        </Form.Item>

        <Collapse
          items={[
            {
              key: "results",
              label: "Blood Markers / Results",
              children: resultFields.map((rf) => (
                <Form.Item key={rf.name} label={rf.label} style={{ marginBottom: 8 }}>
                  <Controller
                    name={`results.${rf.name}`}
                    control={control}
                    render={({ field }) => (
                      <InputNumber
                        {...field}
                        value={field.value as number | undefined}
                        onChange={(v) => field.onChange(v ?? undefined)}
                        style={{ width: "100%" }}
                        placeholder={rf.label}
                      />
                    )}
                  />
                </Form.Item>
              )),
            },
          ]}
          defaultActiveKey={["results"]}
        />

        <Form.Item label="Notes" style={{ marginTop: 16 }}>
          <Controller
            name="notes"
            control={control}
            render={({ field }) => (
              <Input.TextArea {...field} value={field.value ?? ""} rows={3} placeholder="Additional notes" />
            )}
          />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              Save Report
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </form>
  );
}
