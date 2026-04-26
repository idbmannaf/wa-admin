import { useState, useEffect } from "react";
import { Form, Input, Select } from "antd";
import { useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import FromDrawer from "@/components/drawer/FormDrawer";
import { PRIVATE_ROUTERS } from "@/routers/private";
import * as Hooks from "@/hooks";
import * as adminUsersApi from "../apis";
import { getAllRoles } from "@/pages/roles/apis";

export default function AdminUsersDrawer() {
  const [error, setError] = useState<undefined | any>(undefined);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const isCreate = Hooks.usePath(
    PRIVATE_ROUTERS.ADMIN_USERS_CREATE_SCREEN.path
  );

  const { id } = useParams();

  const createEditAdminUser = useMutation({
    mutationFn: isCreate
      ? adminUsersApi.sentInvitations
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
  Hooks.useEditPageTitle(adminUserData?.user?.name);

  const roles: Hooks.QueryResult = useQuery({
    queryKey: ["all-admin-roles"],
    queryFn: ({ queryKey }) => getAllRoles(queryKey[1]),
  });

  const { data: rolesData } = Hooks.useData(roles);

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
          adminRoleIds: adminUserData?.adminRoles?.map((item: any) =>
            Number(item?.id)
          ),
        }
      }
    >
      {isCreate && (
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
      )}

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
      <Form.Item label="Admin Roles" name="adminRoleIds">
        <Select
          allowClear
          showSearch
          mode="multiple"
          optionFilterProp="children"
        >
          {rolesData &&
            rolesData.map((company: { name: string; id: number }) => (
              <Select.Option value={company.id}>{company.name}</Select.Option>
            ))}
        </Select>
      </Form.Item>
    </FromDrawer>
  );
}
