import { Card, Tabs } from "antd";
import type { TabsProps } from "antd";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import * as Hooks from "@/hooks";
import * as uidsApi from "../../apis";
import SummaryTab from "./SummaryTab";
import DataTab from "./DataTab";
import RechargeTab from "./RechargeTab";

export default function UidsTabs() {
  const { id } = useParams();
  const uid: Hooks.QueryResult = useQuery({
    queryKey: ["uid-view-tabs", id],
    queryFn: ({ queryKey }) => uidsApi.getUidById(queryKey[1]),
    enabled: !isNaN(Number(id)),
  });

  const { data: uidData } = Hooks.useData(uid);

  const tabItems: TabsProps["items"] = [
    {
      key: "summary",
      label: "Summary",
      children: <SummaryTab uidData={uidData} />,
    },
    {
      key: "data",
      label: "Data",
      children: <DataTab uidData={uidData} />,
    },
    {
      key: "recharge",
      label: "Recharge",
      children: <RechargeTab uidData={uidData} />,
    },
  ];

  return (
    <Card bordered={false} loading={uid.isLoading}>
      <Tabs defaultActiveKey="summary" items={tabItems} />
    </Card>
  );
}
