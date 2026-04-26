import { useState } from "react";
import { Button, Form, Input, message, Space, Alert } from "antd";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import * as authApi from "@/identity/apis";
import PublicPageFormat from "@/components/public-page-format/PublicPageFormat";
import * as IdentityType from "@/identity/type";

export default function ResetPassword() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const [error, setError] = useState<undefined | any>(undefined);

  const changePassword = useMutation({
    mutationFn: authApi.passwordReset,
  });

  const onFinish = async (values: any) => {
    const payload: IdentityType.PasswordReset = {
      email: values.email,
      password: values.password,
    };

    try {
      changePassword.mutate(payload, {
        onSuccess: () => {
          message.success("Password Reset Successful");
          navigate("/sign-in");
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
      <h4 className="font-size-18 mt-5 text-center">Password Reset!</h4>
      <p className="text-muted text-center">
        Enter new password to continue to SARBS RMS.
      </p>

      <Form
        form={form}
        name="changePassword"
        onFinish={onFinish}
        className="mw-600"
        scrollToFirstError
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

        <Form.Item
          name="password"
          label="Password"
          rules={[
            {
              required: true,
              message: "Please input your password!",
            },
          ]}
          hasFeedback
        >
          <Input.Password />
        </Form.Item>

        <Form.Item
          name="confirm"
          label="Confirm Password"
          dependencies={["password"]}
          hasFeedback
          rules={[
            {
              required: true,
              message: "Please confirm your password!",
            },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(
                  new Error("The new password that you entered do not match!")
                );
              },
            }),
          ]}
        >
          <Input.Password />
        </Form.Item>

        {error && error?.message && (
          <Alert message={error?.message} type="error" />
        )}
        <br />
        <Form.Item>
          <Space>
            <Button
              loading={changePassword.isPending}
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
