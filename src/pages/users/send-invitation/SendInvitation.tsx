import { useState } from "react";
import { Button, Form, Input, message, Space, Alert } from "antd";
import SipleDrawer from "@/components/drawer/SimpleDrawer";
import { useNavigate } from "react-router-dom";
import { PRIVATE_ROUTERS } from "@/routers/private";
import { useMutation } from "@tanstack/react-query";
import * as companiesApi from "@/pages/companies/apis";

export default function SendInvitation() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const [error, setError] = useState<undefined | any>(undefined);

  const sendInvitation = useMutation({
    mutationFn: companiesApi.sendInvitation,
  });

  const onFinish = async (values: any) => {
    try {
      sendInvitation.mutate(values, {
        onSuccess: () => {
          message.success("Invitation Successfully Sent");
        },
        onError: (err: any) => {
          setError(err?.response?.data?.error);
        },
      });
    } catch (err) {
      console.log(err);
    }
  };

  const onClose = () => {
    navigate(PRIVATE_ROUTERS.USER_SCREEN.path);
  };

  return (
    <SipleDrawer
      title={"Send Invitation"}
      basePath={PRIVATE_ROUTERS.USER_SCREEN.path}
    >
      <Form
        form={form}
        name="changePassword"
        onFinish={onFinish}
        layout="vertical"
      >
        <Form.Item
          name="name"
          label="Name"
          rules={[
            {
              required: true,
              message: "Please input your name!",
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="email"
          label="E-mail"
          rules={[
            {
              type: "email",
              message: "The input is not valid E-mail!",
            },
            {
              required: true,
              message: "Please input your E-mail!",
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item className="footer-actions">
          <Space>
            <Button
              loading={sendInvitation.isPending}
              type="primary"
              htmlType="submit"
            >
              Submit
            </Button>
            <Button onClick={onClose}>Close</Button>
          </Space>
        </Form.Item>
      </Form>

      {error && error?.message && (
        <Alert message={error?.message} type="error" />
      )}
    </SipleDrawer>
  );
}
