import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, message, Button } from "antd";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import { PUBLIC_ROUTERS } from "@/routers/public";
import { sendInvitation } from "./apis";
import { InvitationType, QueryParams } from "./type";
import { queryParams } from "./constant";
import PublicPageFormat from "@/components/public-page-format/PublicPageFormat";
import qs from "query-string";

export default function InvitationPage() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const [queries, setQueries] = useState<QueryParams>(queryParams);

  const invitationAccept = useMutation({
    mutationFn: sendInvitation,
  });

  const onFinish = async (values: any) => {
    delete values.confirm;

    const payload = {
      ...values,
      code: queries?.code,
    };

    try {
      invitationAccept.mutate(payload, {
        onSuccess: () => {
          navigate(PUBLIC_ROUTERS.SIGN_IN_SCREEN.path);
        },
        onError: (err: any) => {
          message.error(err?.response?.data?.error?.message);
        },
      });
    } catch (err) {
      console.log(err);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  useEffect(() => {
    const params: any = qs.parse(location.search);
    form.setFieldsValue({
      email: params?.email,
      name: params?.name,
    });
    setQueries(params);
  }, [location.search]);

  return (
    <PublicPageFormat title="Invitation | Sarbs" description=" Invitation Page">
      <h4 className="font-size-18 mt-5 text-center">Welcome !</h4>

      <Form
        name="loginForm"
        layout="vertical"
        form={form}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        className="mt-4"
      >
        <Form.Item<InvitationType>
          label="Name"
          name="name"
          rules={[
            {
              required: true,
              message: "Please input your name!",
            },
          ]}
        >
          <Input placeholder="Enter name" />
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
          <Input disabled placeholder="Enter email" />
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

        <div className="mb-3 row">
          <div className="col-sm-6">
            <a onClick={() => navigate("/sign-in")} className="text-muted">
              <i className="mdi mdi-lock"></i> Sign In?
            </a>
          </div>
          <div className="col-sm-6 text-end">
            <Form.Item>
              <Button
                htmlType="submit"
                type="primary"
                size="middle"
                loading={invitationAccept.isPending}
                className="btn btn-primary waves-effect waves-light"
              >
                Send
              </Button>
            </Form.Item>
          </div>
        </div>
      </Form>
    </PublicPageFormat>
  );
}
