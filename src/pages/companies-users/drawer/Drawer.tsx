import { useState, useEffect } from "react";
import { Form, Input } from "antd";
import { useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import FromDrawer from "@/components/drawer/FormDrawer";
import { PRIVATE_ROUTERS } from "@/routers/private";
import * as Hooks from "@/hooks";
import * as adminUsersApi from "../apis";

export default function AdminUsersDrawer() {
  const [error, setError] = useState<undefined | any>(undefined);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const isCreate = Hooks.usePath(
    PRIVATE_ROUTERS.ADMIN_USERS_CREATE_SCREEN.path
  );

  const { id } = useParams();

  const createEditAdminUser = useMutation({
    mutationFn: isCreate
      ? adminUsersApi.createAdminUser
      : adminUsersApi.editAdminUser,
    onSuccess: () => {
      setIsSubmitted(true);
      setError(undefined);
    },
    onError: (error: any) => {
      setError(error?.response?.data?.error);
    },
  });

  const adminUser: Hooks.QueryResult = useQuery({
    queryKey: ["adminUser", id],
    queryFn: ({ queryKey }) => adminUsersApi.getAdminUserById(queryKey[1]),
    enabled: !isNaN(Number(id)),
  });

  const { data: adminUserData, error: adminUserError } =
    Hooks.useData(adminUser);
  Hooks.useEditPageTitle(adminUserData?.title);

  useEffect(() => {
    setError(adminUserError);
  }, [adminUserError?.message]);

  const onFinish = (values: any) => {
    createEditAdminUser.mutate(
      isCreate ? values : { id: Number(id), ...values }
    );
  };

  const onClose = () => {
    setIsSubmitted(false);
  };

  return (
    <FromDrawer
      title={isCreate ? "Create Admin User" : "Edit Admin User"}
      basePath={PRIVATE_ROUTERS.ADMIN_USERS_SCREEN}
      error={error}
      buttonLoading={createEditAdminUser.isPending}
      buttonDisabled={adminUser.isLoading}
      onFinish={onFinish}
      isSubmitted={isSubmitted}
      isCreate={isCreate}
      onClose={onClose}
      data={
        !isCreate && {
          title: adminUserData?.title,
          description: adminUserData?.description,
          countryId: adminUserData?.countryId,
        }
      }
    >
      <Form.Item
        label="Name"
        name="name"
        rules={[
          {
            required: true,
            message: "Please input name!",
          },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="User Name"
        name="username"
        rules={[
          {
            required: true,
            message: "Please input user name!",
          },
        ]}
      >
        <Input />
      </Form.Item>

      {isCreate && (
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
      )}
    </FromDrawer>
  );
}
