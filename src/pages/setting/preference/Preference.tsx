import {
  Card,
  Form,
  Row,
  Col,
  Space,
  Alert,
  Switch,
  message,
  Button,
  Select,
} from "antd";
import BreadCrumb from "@/components/breadcrumb/BreadCrumb";
import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { QueryResult, useData } from "@/hooks";
import { getSetting, postSetting } from "../apis";
import { initialValuesForm, payloadFormat } from "../helpers";
import { CheckOutlined } from "@ant-design/icons";
import SpinCenter from "@/components/spin-center/SpinCenter";
import * as Hooks from "@/hooks";
import * as companiesApi from "@/pages/companies/apis";

export default function Preference() {
  const [error] = useState<undefined | any>(undefined);
  const [form] = Form.useForm();
  const [companyId, setCompanyId] = useState<number | undefined>(undefined);

  const companies: Hooks.QueryResult = useQuery({
    queryKey: ["Setting-company"],
    queryFn: ({ queryKey }) => companiesApi.getAllCompanies(queryKey[1]),
  });

  const { data: companiesData } = Hooks.useData(companies);

  /** Save  Setting */
  const saveSetting = useMutation({
    mutationFn: postSetting,
    onSuccess: () => {
      message.success("Reporting Graph Setting Saved Successfully");
    },
    onError: (error: any) => {
      message.error(error?.response?.data?.error);
    },
  });

  /** Get  Setting */
  const setSetting: QueryResult = useQuery({
    queryKey: ["get-setting", { companyId }],
    queryFn: ({ queryKey }) => getSetting(queryKey[1]),
    enabled: !!companyId,
  });
  const { data } = useData(setSetting);

  const onFinish = (values: any) => {
    if (!companyId) {
      message.error("Please select Company!");
      return;
    }
    saveSetting.mutate(payloadFormat({ ...values, companyId }));
  };

  const handleCompany = (id: number) => {
    form.setFieldsValue({ companyId: id });
    setCompanyId(id);
  };

  useEffect(() => {
    form.setFieldsValue(initialValuesForm(data));
  }, [data]);

  return (
    <Card title={<BreadCrumb />} bordered={false}>
      <Row>
        <Col>
          <Form.Item
            label="Company"
            name="companyId"
            rules={[
              {
                required: true,
                message: "Please select Company!",
              },
            ]}
          >
            <Select
              allowClear
              showSearch
              optionFilterProp="children"
              loading={companies.isFetching}
              onChange={handleCompany}
              value={companyId}
              style={{ width: "350px" }}
            >
              {companiesData &&
                companiesData.map((company: { id: number; name: string }) => (
                  <Select.Option value={company.id}>
                    {company.name}
                  </Select.Option>
                ))}
            </Select>
          </Form.Item>
        </Col>
      </Row>
      <Form form={form} name="setting" onFinish={onFinish}>
        {!setSetting.isFetching ? (
          <div>
            <Card>
              <Row>
                <Col md={6} sm={12}>
                  <Form.Item
                    name="powerSystemAlarm"
                    label="Power System Alarms"
                  >
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
                <Col md={6} sm={12}>
                  <Form.Item
                    name="environmentalAlarm"
                    label="Environmental Alarms"
                  >
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
                <Col md={6} sm={12}>
                  <Form.Item
                    name="acDcAvailability"
                    label="AC/ DC Availability"
                  >
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
                <Col md={6} sm={12}>
                  <Form.Item
                    name="acPowerAvailability"
                    label="AC Power Availability"
                  >
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
                <Col md={6} sm={12}>
                  <Form.Item
                    name="dcPowerAvailability"
                    label="DC Power Availability"
                  >
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
                <Col md={6} sm={12}>
                  <Form.Item name="powerSlab" label="Power Slab">
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
                <Col md={7} sm={12}>
                  <Form.Item
                    name="loadAllocation"
                    label="Load Allocation/ Usage Chart"
                  >
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
                <Col md={5} sm={12}>
                  <Form.Item name="stateOfCharge" label="State of Charge">
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
                <Col md={6} sm={12}>
                  <Form.Item
                    name="powerSlabOverUsage"
                    label="Power Slab Over Usage"
                  >
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>

                <Col md={6} sm={12}>
                  <Form.Item name="pgDistribution" label="PG Distribution">
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Card>
            <br />
            <Card title="Power Distribution">
              <Row>
                <Col md={6} sm={12}>
                  <Form.Item
                    name="powerDistributionPowerSource"
                    label="Power Source"
                  >
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
                <Col md={6} sm={12}>
                  <Form.Item
                    name="powerDistributionSiteRunHour"
                    label="Site Run Hour"
                  >
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
                <Col md={6} sm={12}>
                  <Form.Item
                    name="powerDistributionEnergyUsage"
                    label="Energy Usage"
                  >
                    <Switch
                      checkedChildren="Show"
                      unCheckedChildren="Hide"
                      defaultChecked
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Card>
            <br />
            <Card title="Reports">
              <Form.Item name="report" label="Reports">
                <Switch
                  checkedChildren="Show"
                  unCheckedChildren="Hide"
                  defaultChecked
                />
              </Form.Item>
            </Card>
            <br />
            {error && error?.message && (
              <Alert message={error?.message} banner type="error" closable />
            )}
            <Form.Item>
              <Space>
                <Button
                  loading={saveSetting.isPending}
                  htmlType="submit"
                  type={"primary"}
                >
                  {!saveSetting.isPending && <CheckOutlined />} Save
                </Button>
              </Space>
            </Form.Item>
          </div>
        ) : (
          <SpinCenter />
        )}
      </Form>
    </Card>
  );
}
