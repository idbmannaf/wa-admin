import { useState, useEffect } from "react";
import { DatePicker, Form, Input, InputNumber, Select } from "antd";
import { useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import FromDrawer from "@/components/drawer/FormDrawer";
import { PRIVATE_ROUTERS } from "@/routers/private";
import * as Hooks from "@/hooks";
import * as devicesApi from "../apis";
import * as companiesApi from "@/pages/companies/apis";
import * as companiesType from "@/pages/companies/type";
import dayjs from "dayjs";

export default function DevicesDrawer() {
  const [error, setError] = useState<undefined | any>(undefined);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const isCreate = Hooks.usePath(PRIVATE_ROUTERS.DEVICES_CREATE_SCREEN.path);

  const { id } = useParams();

  const createEditDevice = useMutation({
    mutationFn: isCreate
      ? devicesApi.createDevice
      : devicesApi.editDevice,
    onSuccess: () => {
      setIsSubmitted(true);
      setError(undefined);
    },
    onError: (error: any) => {
      setError(error?.response?.data?.error);
    },
  });

  const device: Hooks.QueryResult = useQuery({
    queryKey: ["device", id],
    queryFn: ({ queryKey }) => devicesApi.getDeviceById(queryKey[1]),
    enabled: !isNaN(Number(id)),
  });

  const { data: deviceData, error: deviceError } = Hooks.useData(device);
  const companies: Hooks.QueryResult = useQuery({
    queryKey: ["all-companies"],
    queryFn: () => companiesApi.getAllCompanies({}),
  });
  const { data: companiesData } = Hooks.useData(companies);

  Hooks.useEditPageTitle(deviceData?.deviceId);

  useEffect(() => {
    setError(deviceError);
  }, [deviceError]);

  const onFinish = (values: any) => {
    const payload = {
      ...values,
      simExpiresAt: values?.simExpiresAt
        ? values.simExpiresAt.toISOString()
        : undefined,
    };
    createEditDevice.mutate(
      isCreate ? payload : { id: Number(id), ...payload }
    );
  };

  const onClose = () => {
    setIsSubmitted(false);
  };

  return (
    <FromDrawer
      title={isCreate ? "Create Device" : "Edit Device"}
      basePath={PRIVATE_ROUTERS.DEVICES_SCREEN}
      error={error}
      buttonLoading={createEditDevice.isPending}
      buttonDisabled={device.isLoading}
      onFinish={onFinish}
      onClose={onClose}
      isSubmitted={isSubmitted}
      isCreate={isCreate}
      data={
        !isCreate && {
          companyId: deviceData?.companyId,
          deviceId: deviceData?.deviceId,
          simNumber: deviceData?.simNumber,
          calibration: deviceData?.calibration,
          simExpiresAt: deviceData?.simExpiresAt
            ? dayjs(deviceData?.simExpiresAt)
            : undefined,
          address: deviceData?.address,
          lat: deviceData?.lat,
          lng: deviceData?.lng,
        }
      }
    >
      <Form.Item
        label="Zone"
        name="companyId"
        rules={[
          {
            required: true,
            message: "Please select zone!",
          },
        ]}
      >
        <Select
          allowClear
          showSearch
          optionFilterProp="children"
          loading={companies.isFetching}
        >
          {companiesData &&
            companiesData.map((company: companiesType.CompaniesType) => (
              <Select.Option key={company.id} value={company.id}>
                {company.name}
              </Select.Option>
            ))}
        </Select>
      </Form.Item>
      <Form.Item
        label="Device ID"
        name="deviceId"
        rules={[
          {
            required: true,
            message: "Please input device ID!",
          },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="SIM Number"
        name="simNumber"
      >
        <Input />
      </Form.Item>

      <Form.Item label="Calibration" name="calibration">
        <InputNumber style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item label="SIM Expires At" name="simExpiresAt">
        <DatePicker showTime style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item
        label="Address"
        name="address"
      >
        <Input.TextArea />
      </Form.Item>

      <Form.Item label="Latitude" name="lat">
        <Input />
      </Form.Item>

      <Form.Item label="Longitude" name="lng">
        <Input />
      </Form.Item>

    </FromDrawer>
  );
}
