import { useState } from "react";
import { Button, Form, Input, message, Space, Alert } from "antd";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import * as authApi from "@/identity/apis";
import PublicPageFormat from "@/components/public-page-format/PublicPageFormat";

export default function ForgotPassword() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const [error, setError] = useState<undefined | any>(undefined);

  const forgotPassword = useMutation({
    mutationFn: authApi.forgotPassword,
  });

  const onFinish = async (values: any) => {
    try {
      forgotPassword.mutate(values, {
        onSuccess: () => {
          message.success("Mail Successfully Sent");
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
    navigate("/sign-in");
  };

  return (
    <PublicPageFormat
      title="Forgot Password | Sarbs"
      description="Forgot Password Page"
    >
      <h4 className="font-size-18 mt-5 text-center">Forgot Password !</h4>
      <p className="text-muted text-center">
        Enter email to continue to SARBS RMS.
      </p>

      <Form
        form={form}
        name="forgotPassword"
        onFinish={onFinish}
        layout="vertical"
      >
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
        {error && error?.message && (
          <Alert message={error?.message} type="error" />
        )}
        <br />
        <Form.Item>
          <Space>
            <Button
              loading={forgotPassword.isPending}
              type="primary"
              htmlType="submit"
            >
              Submit
            </Button>
            <Button type="link" onClick={onClose}>
              Login
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </PublicPageFormat>
  );
}
