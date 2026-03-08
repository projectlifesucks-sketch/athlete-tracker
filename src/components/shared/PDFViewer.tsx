import { Card, Button, Space, Typography } from "antd";
import { DownloadOutlined, ZoomInOutlined, ZoomOutOutlined } from "@ant-design/icons";

const { Text } = Typography;

interface PDFViewerProps {
  url: string;
  title?: string;
}

export function PDFViewer({ url, title }: PDFViewerProps) {
  return (
    <Card
      title={title ?? "PDF Document"}
      extra={
        <Space>
          <Text type="secondary">Use browser controls to zoom</Text>
          <Button icon={<ZoomInOutlined />} size="small" disabled />
          <Button icon={<ZoomOutOutlined />} size="small" disabled />
          <Button
            icon={<DownloadOutlined />}
            size="small"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download
          </Button>
        </Space>
      }
    >
      <iframe
        src={url}
        style={{ width: "100%", height: 600, border: "none" }}
        title={title ?? "PDF Document"}
      />
    </Card>
  );
}
