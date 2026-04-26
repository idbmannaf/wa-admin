import PublicPageFormat from "@/components/public-page-format/PublicPageFormat";
import * as authApi from "@/identity/apis";
import { saveRolesPermissions, saveTokens } from "@/identity/helpers";
import { UserPermissions } from "@/identity/scopes";
import { JwtPayload, LoginFieldType } from "@/identity/type";
import { useMutation } from "@tanstack/react-query";
import { Alert, Button, Form, Input, message } from "antd";
import { jwtDecode } from "jwt-decode";
import { uniq } from "lodash";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function SignInPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<undefined | any>(undefined);

  const successRedirectUrl: string = location.state?.from?.pathname ?? "/";

  const userLogin = useMutation({
    mutationFn: authApi.loginUser,
  });

  const onFinish = async (values: any) => {
    try {
      userLogin.mutate(values, {
        onSuccess: (response) => {
          if (!response) {
            throw new Error("Something went wrong!");
          }

          const accessToken = response?.data?.data?.accessToken;
          const refreshToken = response?.data?.data?.refreshToken;
          const decoded: JwtPayload = jwtDecode(accessToken);

          if (decoded.roles.includes("USER")) {
            navigate("/sign-in");
            setError("You have to login with admin credential!");
          } else {
            const actions: string[] = [];
            const companies: number[] = [];

            if (decoded?.adminRoles && decoded?.adminRoles.length > 0) {
              for (let index = 0; index < decoded?.adminRoles.length; index++) {
                actions.push(...decoded?.adminRoles[index].actions);
                companies.push(...decoded?.adminRoles[index].companies);
              }
            }
            saveTokens(accessToken, refreshToken);
            saveRolesPermissions(
              decoded.roles,
              [UserPermissions.TEST_READ],
              uniq(actions),
              uniq(companies)
            );
            navigate(successRedirectUrl);
          }
        },
        onError: (error: any) => {
          message.error(error?.message);
        },
      });
    } catch (err) {
      console.log(err);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <PublicPageFormat title="Sign In | iThink RMS" description="Sign In Page">
      <h4 className="font-size-18 mt-5 text-center">Welcome Back !</h4>
      <p className="text-muted text-center">
        Sign in to continue to iThink RMS.
      </p>

      <Form
        name="loginForm"
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        className="mt-4"
      >
        <Form.Item<LoginFieldType>
          label="Username"
          name="username"
          rules={[
            {
              required: true,
              message: "Please input your username!",
            },
          ]}
        >
          <Input placeholder="Enter username"/>
        </Form.Item>

        <Form.Item<LoginFieldType>
          label="Password"
          name="password"
          rules={[
            {
              required: true,
              message: "Please input your password!",
            },
          ]}
        >
          <Input.Password placeholder="Enter password" />
        </Form.Item>

        {error && <Alert message={error} banner type="error" closable />}
        <br />

        <div className="mb-3 row">
          <div className="col-sm-6">
            <Link to="/forgot-password" className="text-muted">
              <i className="mdi mdi-lock"></i> Forgot your password?
            </Link>
          </div>
          <div className="col-sm-6 text-end">
            <Form.Item>
              <Button
                htmlType="submit"
                type="primary"
                size="middle"
                loading={userLogin.isPending}
                className="btn btn-primary waves-effect waves-light"
              >
                Log In
              </Button>
            </Form.Item>
          </div>
        </div>
      </Form>
    </PublicPageFormat>
  );
}
