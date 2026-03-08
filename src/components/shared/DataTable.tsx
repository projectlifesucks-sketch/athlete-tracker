import { Table, Input } from "antd";
import type { TableProps } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useState, useMemo } from "react";

interface DataTableProps<T> extends Omit<TableProps<T>, "dataSource"> {
  data: T[] | undefined;
  searchFields?: (keyof T)[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function DataTable<T extends Record<string, any>>({
  data,
  searchFields,
  ...tableProps
}: DataTableProps<T>) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!data || !search || !searchFields?.length) return data;
    const lower = search.toLowerCase();
    return data.filter((item) =>
      searchFields.some((field) => {
        const val = item[field];
        return typeof val === "string" && val.toLowerCase().includes(lower);
      })
    );
  }, [data, search, searchFields]);

  return (
    <div>
      {searchFields && searchFields.length > 0 && (
        <Input
          prefix={<SearchOutlined />}
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginBottom: 16, maxWidth: 300 }}
          allowClear
        />
      )}
      <Table
        dataSource={filtered}
        pagination={{ pageSize: 10, showSizeChanger: true }}
        {...tableProps}
      />
    </div>
  );
}
