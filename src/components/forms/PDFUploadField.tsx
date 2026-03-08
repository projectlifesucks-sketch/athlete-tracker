import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Typography, Progress, Alert, Card } from "antd";
import { InboxOutlined, FilePdfOutlined } from "@ant-design/icons";

const { Text } = Typography;

interface PDFUploadFieldProps {
  onFileSelected: (file: File) => void;
  uploading: boolean;
  progress: number;
  error: string | null;
  fileName?: string;
}

const MAX_SIZE = 25 * 1024 * 1024; // 25MB

export function PDFUploadField({ onFileSelected, uploading, progress, error, fileName }: PDFUploadFieldProps) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      if (accepted.length > 0) {
        onFileSelected(accepted[0]);
      }
    },
    [onFileSelected]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxSize: MAX_SIZE,
    multiple: false,
    disabled: uploading,
  });

  return (
    <div>
      <Card
        {...getRootProps()}
        style={{
          border: "2px dashed #d9d9d9",
          borderColor: isDragActive ? "#1677ff" : "#d9d9d9",
          textAlign: "center",
          cursor: uploading ? "not-allowed" : "pointer",
          padding: 24,
        }}
      >
        <input {...getInputProps()} />
        {fileName ? (
          <div>
            <FilePdfOutlined style={{ fontSize: 32, color: "#ff4d4f" }} />
            <br />
            <Text strong>{fileName}</Text>
          </div>
        ) : (
          <div>
            <InboxOutlined style={{ fontSize: 32, color: "#1677ff" }} />
            <br />
            <Text>
              {isDragActive ? "Drop PDF here" : "Click or drag PDF file to upload"}
            </Text>
            <br />
            <Text type="secondary">PDF only, max 25MB</Text>
          </div>
        )}
      </Card>

      {uploading && <Progress percent={Math.round(progress)} style={{ marginTop: 8 }} />}

      {error && <Alert type="error" message={error} style={{ marginTop: 8 }} />}

      {fileRejections.length > 0 && (
        <Alert
          type="error"
          message={fileRejections[0].errors.map((e) => e.message).join(", ")}
          style={{ marginTop: 8 }}
        />
      )}
    </div>
  );
}
