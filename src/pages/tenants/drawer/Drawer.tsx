import { useState, useEffect } from "react";
import { Form, Input, Select, Switch } from "antd";
import { useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import FromDrawer from "@/components/drawer/FormDrawer";
import { PRIVATE_ROUTERS } from "@/routers/private";
import * as Hooks from "@/hooks";
import * as tenantsApi from "../apis";
import * as countriesApi from "@/common-apis/countryApi";

export default function TenantsDrawer() {
  const [error, setError] = useState<undefined | any>(undefined);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const isCreate = Hooks.usePath(PRIVATE_ROUTERS.TENANTS_CREATE_SCREEN.path);

  const { id } = useParams();

  const createEditTenant = useMutation({
    mutationFn: isCreate ? tenantsApi.createTenant : tenantsApi.editTenant,
    onSuccess: () => {
      setIsSubmitted(true);
      setError(undefined);
    },
    onError: (error: any) => {
      setError(error?.response?.data?.error);
    },
  });

  const tenant: Hooks.QueryResult = useQuery({
    queryKey: ["tenant", id],
    queryFn: ({ queryKey }) => tenantsApi.getTenantById(queryKey[1]),
    enabled: !isNaN(Number(id)),
  });

  const { data: tenantData, error: tenantError } = Hooks.useData(tenant);

  useEffect(() => {
    setError(tenantError);
  }, [tenantError?.message]);

  const countries: Hooks.QueryResult = useQuery({
    queryKey: ["countries"],
    queryFn: countriesApi.getCountries,
    enabled: isCreate,
  });

  const { data: countriesData } = Hooks.useData(countries);
  Hooks.useEditPageTitle(tenantData?.name);

  const onFinish = (values: any) => {
    createEditTenant.mutate(isCreate ? values : { id: Number(id), ...values });
  };

  const onClose = () => {
    setIsSubmitted(false);
  };

  return (
    <FromDrawer
      title={isCreate ? "Create Tenant" : "Edit Tenant"}
      basePath={PRIVATE_ROUTERS.TENANTS_SCREEN}
      error={error}
      buttonLoading={createEditTenant.isPending}
      buttonDisabled={tenant.isLoading}
      onFinish={onFinish}
      isSubmitted={isSubmitted}
      isCreate={isCreate}
      onClose={onClose}
      data={
        !isCreate && {
          name: tenantData?.name,
          description: tenantData?.description,
          countryId: tenantData?.countryId,
          isActive: tenantData?.isActive,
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

      {isCreate && (
        <Form.Item
          label="Country	"
          name="countryId"
          rules={[
            {
              required: true,
              message: "Please select country!",
            },
          ]}
        >
          <Select
            disabled={!isCreate}
            allowClear
            showSearch
            optionFilterProp="children"
          >
            {countriesData &&
              countriesData.map(
                (country: { id: number; name: string; code: string }) => (
                  <Select.Option value={country.id}>
                    {country.name}
                  </Select.Option>
                )
              )}
          </Select>
        </Form.Item>
      )}

      {!isCreate && (
        <Form.Item
          label="Active Status"
          name="isActive"
          valuePropName="checked"
        >
          <Switch checkedChildren="Active" unCheckedChildren="InActive" />
        </Form.Item>
      )}
    </FromDrawer>
  );
}
