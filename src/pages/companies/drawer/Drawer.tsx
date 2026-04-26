import { useState, useEffect, useCallback } from "react";
import { Form, Input, Select, Switch } from "antd";
import { useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import FromDrawer from "@/components/drawer/FormDrawer";
import { PRIVATE_ROUTERS } from "@/routers/private";
import * as Hooks from "@/hooks";
import * as companiesApi from "../apis";
import * as countriesApi from "@/common-apis/countryApi";
import * as tenantsApi from "@/pages/tenants/apis";

export default function CompaniesDrawer() {
  const [error, setError] = useState<undefined | any>(undefined);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const [selectCountryId, setSelectCountryId] = useState<null | number>(null);
  const isCreate = Hooks.usePath(PRIVATE_ROUTERS.COMPANIES_CREATE_SCREEN.path);

  const { id } = useParams();

  const createEditCompany = useMutation({
    mutationFn: isCreate
      ? companiesApi.createCompany
      : companiesApi.editCompany,
    onSuccess: () => {
      setIsSubmitted(true);
      setError(undefined);
    },
    onError: (error: any) => {
      setError(error?.response?.data?.error);
    },
  });

  const company: Hooks.QueryResult = useQuery({
    queryKey: ["cluster", id],
    queryFn: ({ queryKey }) => companiesApi.getCompanyById(queryKey[1]),
    enabled: !isNaN(Number(id)),
  });

  const { data: companyData, error: companyError } = Hooks.useData(company);
  Hooks.useEditPageTitle(companyData?.name);

  useEffect(() => {
    setError(companyError);
  }, [companyError?.message]);

  const countries: Hooks.QueryResult = useQuery({
    queryKey: ["countries"],
    queryFn: countriesApi.getCountries,
    enabled: Boolean(id) || isCreate,
  });

  const { data: countriesData } = Hooks.useData(countries);

  const tenants: Hooks.QueryResult = useQuery({
    queryKey: [
      "tenantsCountry",
      { isActive: true, countryId: selectCountryId },
    ],
    queryFn: ({ queryKey }) => tenantsApi.getAllTenants(queryKey[1]),
    enabled: (Boolean(id) || isCreate) && !!selectCountryId,
  });

  const { data: tenantsData } = Hooks.useData(tenants);

  const onFinish = (values: any) => {
    values.tenants = values.tenants.map((id: number) => {
      return { tenantId: id };
    });
    createEditCompany.mutate(isCreate ? values : { id: Number(id), ...values });
  };

  const onClose = () => {
    setIsSubmitted(false);
    setSelectCountryId(null);
  };

  const handleCountry = useCallback(
    (countryId: number | null) => {
      setSelectCountryId(countryId);
    },
    [setSelectCountryId]
  );

  useEffect(() => {
    setSelectCountryId(companyData?.country?.id);
  }, [companyData?.country?.id]);

  return (
    <FromDrawer
      title={isCreate ? "Create Company" : "Edit Company"}
      basePath={PRIVATE_ROUTERS.COMPANIES_SCREEN}
      error={error}
      buttonLoading={createEditCompany.isPending}
      buttonDisabled={company.isLoading}
      onFinish={onFinish}
      onClose={onClose}
      isSubmitted={isSubmitted}
      isCreate={isCreate}
      data={
        !isCreate && {
          name: companyData?.name,
          address: companyData?.address,
          countryId: companyData?.country?.id,
          isActive: companyData?.isActive,
          logo: companyData?.logo,
          ownerName: companyData?.ownerInfo?.name,
          ownerEmail: companyData?.ownerInfo?.email,
          tenants: !isCreate
            ? companyData?.tenants.map((item: any) => item?.tenantId)
            : [],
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
        label="Address"
        name="address"
        rules={[
          {
            required: true,
            message: "Please input Address!",
          },
        ]}
      >
        <Input.TextArea />
      </Form.Item>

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
          onChange={(value) => handleCountry(value)}
        >
          {countriesData &&
            countriesData.map(
              (country: { id: number; name: string; code: string }) => (
                <Select.Option value={country.id}>{country.name}</Select.Option>
              )
            )}
        </Select>
      </Form.Item>

      <Form.Item
        label="Tenants"
        name="tenants"
        
        rules={[
          {
            required: true,
            message: "Please select Tenants!",
          },
        ]}
      >
        <Select
          loading={tenants.isFetching}
          mode="multiple"
          allowClear={false}
          showSearch
        >
          {tenantsData &&
            tenantsData.map((tenant: { id: number; name: string }) => (
              <Select.Option value={tenant.id}>{tenant.name}</Select.Option>
            ))}
        </Select>
      </Form.Item>

      <Form.Item
        label="Owner Email"
        name="ownerEmail"
        rules={[
          {
            required: true,
            message: "Please input Owner Email!",
          },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Owner Name"
        name="ownerName"
        rules={[
          {
            required: true,
            message: "Please input Owner Name!",
          },
        ]}
      >
        <Input />
      </Form.Item>


      <Form.Item label="Active Status" name="isActive" valuePropName="checked">
        <Switch checkedChildren="Active" unCheckedChildren="InActive" />
      </Form.Item>

    </FromDrawer>
  );
}
