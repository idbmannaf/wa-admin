import { Card, Col, Descriptions, Row, Statistic, Tag } from "antd";
import { useQuery } from "@tanstack/react-query";
import * as Hooks from "@/hooks";
import * as uidsApi from "../../apis";
import * as uidsType from "../../type";

interface SummaryTabProps {
  uidData: any;
}

export default function SummaryTab({ uidData }: SummaryTabProps) {
  const uidId = uidData?.id;
  const uidSummary: Hooks.QueryResult = useQuery({
    queryKey: ["uid-summary", uidId],
    queryFn: ({ queryKey }) => uidsApi.getUidSummary(queryKey[1]),
    enabled: !!uidId,
  });

  const { data: summaryData } = Hooks.useData(uidSummary);
  const status = (summaryData?.status || "inactive") as uidsType.UidStatusType;

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} loading={uidSummary.isLoading}>
            <Statistic
              title="Current Balance"
              value={summaryData?.currentBalance ?? 0}
              precision={2}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} loading={uidSummary.isLoading}>
            <Statistic
              title="Total Amount"
              value={summaryData?.totalAmount ?? 0}
              precision={2}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} loading={uidSummary.isLoading}>
            <Statistic
              title="Total Transactions"
              value={summaryData?.totalTransactions ?? 0}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} loading={uidSummary.isLoading}>
            <Statistic
              title="Total Dispensed Water"
              value={summaryData?.totalDispensesWater ?? 0}
              precision={2}
            />
          </Card>
        </Col>
      </Row>

      <Card bordered={false} loading={uidSummary.isLoading}>
        <Descriptions column={{ xs: 1, sm: 1, md: 2 }} bordered>
          <Descriptions.Item label="UID">
            {summaryData?.uid || "---"}
          </Descriptions.Item>
          <Descriptions.Item label="Status">
            <Tag
              color={
                status === "active"
                  ? "green"
                  : status === "blocked"
                  ? "red"
                  : status === "lost"
                  ? "volcano"
                  : status === "expired"
                  ? "gold"
                  : "default"
              }
            >
              {status.toUpperCase()}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Card Holder Name">
            {summaryData?.cardHolderName || "---"}
          </Descriptions.Item>
          <Descriptions.Item label="NID">
            {summaryData?.cardHolderNid || "---"}
          </Descriptions.Item>
          <Descriptions.Item label="Mobile">
            {summaryData?.cardHolderMobile || "---"}
          </Descriptions.Item>
          <Descriptions.Item label="Email">
            {summaryData?.cardHolderEmail || "---"}
          </Descriptions.Item>
          <Descriptions.Item label="Address" span={2}>
            {summaryData?.cardHolderAddress || "---"}
          </Descriptions.Item>
          <Descriptions.Item label="Created At">
            {summaryData?.createdAt
              ? new Date(summaryData.createdAt).toLocaleString()
              : "---"}
          </Descriptions.Item>
          <Descriptions.Item label="Created By">
            {summaryData?.createdBy?.name ||
              summaryData?.createdBy?.email ||
              "---"}
          </Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
}
