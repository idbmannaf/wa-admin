import { useState, useEffect } from "react";
import { Form, Input, Select } from "antd";
import { useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import FromDrawer from "@/components/drawer/FormDrawer";
import { PRIVATE_ROUTERS } from "@/routers/private";
import * as Hooks from "@/hooks";
import * as rolesApi from "../apis";
import { ROLES } from "../constant";
import { getAllCompanies } from "@/pages/companies/apis";

export default function RolesDrawer() {
  const [error, setError] = useState<undefined | any>(undefined);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const isCreate = Hooks.usePath(PRIVATE_ROUTERS.ROLES_CREATE_SCREEN.path);

  const { id } = useParams();

  const createEditRole = useMutation({
    mutationFn: isCreate ? rolesApi.createRole : rolesApi.editRole,
    onSuccess: () => {
      setIsSubmitted(true);
      setError(undefined);
    },
    onError: (error: any) => {
      setError(error?.response?.data?.error);
    },
  });

  const role: Hooks.QueryResult = useQuery({
    queryKey: [`role-${id}`, id],
    queryFn: ({ queryKey }) => rolesApi.getRoleById(queryKey[1]),
    enabled: !isNaN(Number(id)),
  });

  const { data: roleData, error: roleError } = Hooks.useData(role);

  useEffect(() => {
    setError(roleError);
  }, [roleError?.message]);

  const companies: Hooks.QueryResult = useQuery({
    queryKey: ["companies"],
    queryFn: getAllCompanies,
  });

  const { data: companiesData } = Hooks.useData(companies);
  Hooks.useEditPageTitle(roleData?.name);

  const onFinish = (values: any) => {
    values.companyScopes = values?.companyScopes ? values?.companyScopes?.map((id: number) => {
      return {
        companyId: id,
      };
    }) : [];

    values.actions = values.actions ?? [];
    createEditRole.mutate(isCreate ? values : { id: Number(id), ...values });
  };

  const onClose = () => {
    setIsSubmitted(false);
  };

  return (
    <FromDrawer
      title={isCreate ? "Create Role" : "Edit Role"}
      basePath={PRIVATE_ROUTERS.ROLES_SCREEN}
      error={error}
      buttonLoading={createEditRole.isPending}
      buttonDisabled={role.isLoading}
      onFinish={onFinish}
      isSubmitted={isSubmitted}
      isCreate={isCreate}
      onClose={onClose}
      data={
        !isCreate && {
          name: roleData?.name,
          description: roleData?.description,
          actions: roleData?.actions,
          companyScopes: roleData?.companyScopes?.map((item: any) =>
            Number(item.company?.id)
          ),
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
        label="Description"
        name="description"
        rules={[
          {
            required: true,
            message: "Please input Description!",
          },
        ]}
      >
        <Input.TextArea />
      </Form.Item>

      <Form.Item label="Actions	" name="actions">
        <Select
          allowClear
          showSearch
          mode="multiple"
          optionFilterProp="children"

        >
          {ROLES &&
            ROLES.map((role: { name: string; value: string }) => (
              <Select.Option value={role.value}>{role.name}</Select.Option>
            ))}
        </Select>
      </Form.Item>

      <Form.Item label="Companies" name="companyScopes">
        <Select
          allowClear
          showSearch
          mode="multiple"
          optionFilterProp="children"
        >
          {companiesData &&
            companiesData.map((company: { name: string; id: number }) => (
              <Select.Option value={company.id}>{company.name}</Select.Option>
            ))}
        </Select>
      </Form.Item>
    </FromDrawer>
  );
}
