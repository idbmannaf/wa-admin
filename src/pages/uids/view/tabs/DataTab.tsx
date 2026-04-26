import { Table, Tag } from "antd";
import { useQuery } from "@tanstack/react-query";
import * as Hooks from "@/hooks";
import * as uidsApi from "../../apis";
import * as uidsType from "../../type";

interface DataTabProps {
  uidData: any;
}


export default function DataTab({ uidData }: DataTabProps) {
  const uidId = uidData?.id;
  const dispenses: Hooks.QueryResult = useQuery({
    queryKey: ["uid-dispenses", uidId],
    queryFn: ({ queryKey }) => uidsApi.getDispenses({ uidId: queryKey[1] }),
    enabled: !!uidId,
  });

  const { data: dispensesData, meta: dispensesMeta } = Hooks.useData(dispenses);

  return (
    <Table<uidsType.DispenseType>
      rowKey="id"
      dataSource={dispensesData || []}
      loading={dispenses.isLoading}
      pagination={{
        pageSize: 10,
        total: dispensesMeta?.count,
      }}
      columns={[
        { title: "Request ID", dataIndex: "requestId", key: "requestId" },
        { title: "Device ID", dataIndex: "deviceId", key: "deviceId" },
        { title: "Zone ID", dataIndex: "companyId", key: "companyId" },
        { title: "UID", dataIndex: "uid", key: "uid" },
        {
          title: "Dispensed Water",
          dataIndex: "dispensedWater",
          key: "dispensedWater",
        },
        {
          title: "Status",
          dataIndex: "status",
          key: "status",
          render: (status: uidsType.DispenseStatusType) => (
            <Tag color={status === "Processing" ? "gold" : "green"}>{status}</Tag>
          ),
        },
        {
          title: "Start Time",
          dataIndex: "startTime",
          key: "startTime",
          render: (value: string) =>
            value ? new Date(value).toLocaleString() : "---",
        },
        {
          title: "End Time",
          dataIndex: "endTime",
          key: "endTime",
          render: (value: string) =>
            value ? new Date(value).toLocaleString() : "---",
        },
        {
          title: "Created At",
          dataIndex: "createdAt",
          key: "createdAt",
          render: (value: string) =>
            value ? new Date(value).toLocaleString() : "---",
        },
      ]}
    />
  );
}
