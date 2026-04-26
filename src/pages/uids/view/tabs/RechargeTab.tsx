import { Button, Form, InputNumber, Select, Space, Table, message } from "antd";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as Hooks from "@/hooks";
import * as uidsApi from "../../apis";
import * as uidsType from "../../type";

interface RechargeTabProps {
  uidData: any;
}

export default function RechargeTab({ uidData }: RechargeTabProps) {
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const uidId = uidData?.id;

  const transactions: Hooks.QueryResult = useQuery({
    queryKey: ["uid-transactions", uidId],
    queryFn: ({ queryKey }) =>
      uidsApi.getUidTransactions({ id: queryKey[1] as number }),
    enabled: !!uidId,
  });

  const { data: transactionsData, meta: transactionsMeta } =
    Hooks.useData(transactions);

  const createRecharge = useMutation({
    mutationFn: uidsApi.createUidTransaction,
    onSuccess: () => {
      message.success("Recharge created successfully.");
      form.resetFields(["paymentMethod", "amount", "status"]);
      queryClient.invalidateQueries({
        queryKey: ["uid-transactions", uidId],
      });
    },
    onError: (error: any) => {
      message.error(
        error?.response?.data?.error?.message || "Failed to create recharge."
      );
    },
  });

  const handleSubmit = (values: {
    paymentMethod: string;
    amount: number;
    status?: uidsType.TransactionStatusType;
  }) => {
    if (!uidId) return;
    createRecharge.mutate({
      id: uidId,
      payload: {
        paymentMethod: values.paymentMethod,
        amount: Number(values.amount),
        uidId: Number(uidId),
        status: values.status,
      },
    });
  };

  return (
    <div>
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Space align="start" wrap style={{ width: "100%" }}>
          <Form.Item
            label="Payment Method"
            name="paymentMethod"
            rules={[{ required: true, message: "Please select payment method." }]}
            style={{ minWidth: 220 }}
          >
            <Select
              placeholder="Select payment method"
              options={[
                { label: "Cash", value: "cash" },
                { label: "Card", value: "card" },
                { label: "Mobile Banking", value: "mobile_banking" },
                { label: "Bank Transfer", value: "bank_transfer" },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Amount"
            name="amount"
            rules={[{ required: true, message: "Please enter amount." }]}
            style={{ minWidth: 180 }}
          >
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item label="Status (Optional)" name="status" style={{ minWidth: 180 }}>
            <Select
              allowClear
              placeholder="Select status"
              options={[
                { label: "Paid", value: "Paid" },
                { label: "Pending", value: "Pending" },
                { label: "Processing", value: "Processing" },
              ]}
            />
          </Form.Item>

          <Form.Item label=" " style={{ minWidth: 140 }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={createRecharge.isPending}
              disabled={!uidId}
            >
              Recharge
            </Button>
          </Form.Item>
        </Space>
      </Form>

      <Table<uidsType.TransactionType>
        rowKey="id"
        dataSource={transactionsData || []}
        loading={transactions.isLoading}
        pagination={{
          pageSize: 10,
          total: transactionsMeta?.count,
        }}
        columns={[
          { title: "ID", dataIndex: "id", key: "id", width: 80 },
          {
            title: "Payment Method",
            dataIndex: "paymentMethod",
            key: "paymentMethod",
          },
          { title: "Amount", dataIndex: "amount", key: "amount" },
          { title: "Status", dataIndex: "status", key: "status" },
          { title: "UID ID", dataIndex: "uidId", key: "uidId" },
          {
            title: "Created At",
            dataIndex: "createdAt",
            key: "createdAt",
            render: (value: string) =>
              value ? new Date(value).toLocaleString() : "---",
          },
        ]}
      />
    </div>
  );
}
