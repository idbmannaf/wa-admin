import { useState, useEffect } from "react";
import {
  Form,
  Input,
  Select,
  Switch,
  InputNumber,
  Button,
  Space,
  message,
  Alert,
  Card,
  Spin,
  Col,
  Row,
} from "antd";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import { PRIVATE_ROUTERS } from "@/routers/private";
import * as Hooks from "@/hooks";
import PageFormat from "@/components/page-format/PageFormat";
import * as companiesType from "@/pages/companies/type";
import * as towersApi from "../apis";
import * as companiesApi from "@/pages/companies/apis";
import * as clustersApi from "@/common-apis/clustersApi";
import * as regionsApi from "@/common-apis/regionsApi";
import * as zoneApi from "@/common-apis/zoneApi";
import styles from "./page.module.scss";

export default function TowersDrawer() {
  const queryClient = useQueryClient();
  const [form] = Form.useForm();

  const [error, setError] = useState<undefined | any>(undefined);
  const [companyId, setCompanyId] = useState<undefined | number>(undefined);
  const [regionId, setRegionId] = useState<undefined | number>(undefined);
  const [zoneId, setZoneId] = useState<undefined | number>(undefined);

  const navigate = useNavigate();
  const isCreate = Hooks.usePath(PRIVATE_ROUTERS.TOWERS_CREATE_SCREEN.path);

  const { id } = useParams();

  const createEditTower = useMutation({
    mutationFn: isCreate ? towersApi.createTower : towersApi.editTower,
    onSuccess: () => {
      message.success(
        isCreate ? "Created Successfully" : "Updated Successfully"
      );
      setError(undefined);
      navigate(PRIVATE_ROUTERS.TOWERS_SCREEN.path);
      queryClient.invalidateQueries({
        queryKey: [PRIVATE_ROUTERS.TOWERS_SCREEN.title],
      });
    },
    onError: (error: any) => {
      setError(error?.response?.data?.error);
    },
  });

  const tower: Hooks.QueryResult = useQuery({
    queryKey: ["tower", id],
    queryFn: ({ queryKey }) => towersApi.getTowerById(queryKey[1]),
    enabled: !isNaN(Number(id)),
  });

  const { data: towerData, error: towerError } = Hooks.useData(tower);
  Hooks.useEditPageTitle(towerData?.name);

  useEffect(() => {
    setError(towerError);
  }, [towerError?.message]);

  const tenants: Hooks.QueryResult = useQuery({
    queryKey: ["companyTenants", { isActive: true, companyId }],
    queryFn: ({ queryKey }) => companiesApi.getCompanyTenants(queryKey[1]),
    enabled: !!companyId,
  });

  const { data: tenantsData } = Hooks.useData(tenants);

  const companies: Hooks.QueryResult = useQuery({
    queryKey: ["companies", { isActive: true }],
    queryFn: ({ queryKey }) => companiesApi.getAllCompanies(queryKey[1]),
  });

  const { data: companiesData } = Hooks.useData(companies);

  const regions: Hooks.QueryResult = useQuery({
    queryKey: ["regions", { isActive: true, companyId }],
    queryFn: ({ queryKey }) => regionsApi.getAllRegions(queryKey[1]),
    enabled: !!companyId,
  });

  const { data: regionsData } = Hooks.useData(regions);

  const zones: Hooks.QueryResult = useQuery({
    queryKey: ["zones", { isActive: true, regionId }],
    queryFn: ({ queryKey }) => zoneApi.getAllZones(queryKey[1]),
    enabled: !!regionId,
  });

  const { data: zonesData } = Hooks.useData(zones);

  const clusters: Hooks.QueryResult = useQuery({
    queryKey: ["clusters", { isActive: true, zoneId }],
    queryFn: ({ queryKey }) => clustersApi.getAllClusters(queryKey[1]),
    enabled: !!zoneId,
  });

  const { data: clustersData } = Hooks.useData(clusters);

  const onFinish = (values: any) => {
    values.tenantsLoad = values.tenantsLoad.map((item: any) => {
      return {
        id: item.id,
        tenantId: item.tenantId,
        maxLoadValue: item.maxLoadValue,
      };
    });
    createEditTower.mutate(isCreate ? values : { id: Number(id), ...values });
  };

  const onClose = () => {
    form.resetFields();
    navigate(PRIVATE_ROUTERS.TOWERS_SCREEN.path);
  };

  const handleCompany = (companyId: number) => {
    form.setFieldsValue({ regionId: null });
    form.setFieldsValue({ zoneId: null });
    form.setFieldsValue({ clusterId: null });
    setRegionId(undefined);
    setZoneId(undefined);
    setCompanyId(companyId);
  };

  const handleRegion = (regionId: number) => {
    form.setFieldsValue({ zoneId: null });
    form.setFieldsValue({ clusterId: null });
    setZoneId(undefined);
    setRegionId(regionId);
  };

  const handleZone = (zoneId: number) => {
    form.setFieldsValue({ clusterId: null });
    setZoneId(zoneId);
  };

  useEffect(() => {
    if (towerData) {
      if (towerData?.company) setCompanyId(towerData?.company?.id);
      if (towerData?.region) setRegionId(towerData?.region?.id);
      if (towerData?.zone) setZoneId(towerData?.zone?.id);

      form.setFieldsValue({
        name: towerData?.name,
        address: towerData?.address,
        lat: towerData?.lat,
        lng: towerData?.lng,
        companyId: towerData?.company?.id,
        regionId: towerData?.region?.id,
        zoneId: towerData?.zone?.id,
        clusterId: towerData?.cluster?.id,
        simNumber: towerData?.simNumber,
        chipId: towerData?.chipId,
        mnoSiteId: towerData?.mnoSiteId,
        ftbSiteId: towerData?.ftbSiteId,
        isSmuLock: towerData?.isSmuLock,
        isBms: towerData?.isBms,
        hasSolar: !!towerData?.hasSolar,
        dcVoltage: Number(towerData?.dcVoltage ?? 0),
        llvdVoltage: Number(towerData?.llvdVoltage ?? 0),
        tenantsLoad: towerData?.tenantsLoad.map((item: any) => {
          return {
            tenantId: Number(item.tenantId),
            maxLoadValue: Number(item.maxLoadValue),
            id: Number(item?.id),
          };
        }),
        batteries: towerData?.batteries,
      });
    }
  }, [towerData]);

  return (
    <PageFormat title="Tower Edit | Sarbs" description="Towers Page">
      <div className="row">
        <div className="col-12">
          <Card
            title={`${isCreate ? " Create" : " Edit"} Tower`}
            bordered={false}
          >
            <Form
              title={isCreate ? "Create Tower" : "Edit Tower"}
              form={form}
              onFinish={onFinish}
              layout="vertical"
            >
              <Row justify="space-between">
                <Col span={11}>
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
                </Col>
                <Col span={11}>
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
                </Col>

                <Col span={11}>
                  <Form.Item
                    label="Latitude"
                    name="lat"
                    rules={[
                      {
                        required: true,
                        message: "Please input Latitude!",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>

                <Col span={11}>
                  <Form.Item
                    label="Longitude"
                    name="lng"
                    rules={[
                      {
                        required: true,
                        message: "Please input Longitude!",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>

                <Col span={11}>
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
                    >
                      {companiesData &&
                        companiesData.map(
                          (company: companiesType.CompaniesType) => (
                            <Select.Option value={company.id}>
                              {company.name}
                            </Select.Option>
                          )
                        )}
                    </Select>
                  </Form.Item>
                </Col>

                <Col span={11}>
                  <Form.Item
                    label="Region"
                    name="regionId"
                    rules={[
                      {
                        required: true,
                        message: "Please select Region!",
                      },
                    ]}
                  >
                    <Select
                      allowClear
                      showSearch
                      optionFilterProp="children"
                      loading={regions.isFetching}
                      onChange={handleRegion}
                      disabled={!companyId}
                    >
                      {regionsData &&
                        regionsData.map((region: any) => (
                          <Select.Option value={region.id}>
                            {region.title}
                          </Select.Option>
                        ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={11}>
                  <Form.Item
                    label="Zone"
                    name="zoneId"
                    rules={[
                      {
                        required: true,
                        message: "Please input zone!",
                      },
                    ]}
                  >
                    <Select
                      allowClear
                      showSearch
                      optionFilterProp="children"
                      loading={zones.isFetching}
                      onChange={handleZone}
                      disabled={!regionId}
                    >
                      {zonesData &&
                        zonesData.map((zone: any) => (
                          <Select.Option value={zone.id}>
                            {zone.title}
                          </Select.Option>
                        ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={11}>
                  <Form.Item
                    label="Cluster"
                    name="clusterId"
                    rules={[
                      {
                        required: true,
                        message: "Please input cluster!",
                      },
                    ]}
                  >
                    <Select
                      allowClear
                      showSearch
                      optionFilterProp="children"
                      loading={clusters.isFetching}
                      disabled={!zoneId}
                    >
                      {clustersData &&
                        clustersData.map((cluster: any) => (
                          <Select.Option value={cluster.id}>
                            {cluster.title}
                          </Select.Option>
                        ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={11}>
                  <Form.Item
                    label="Sim Number"
                    name="simNumber"
                    rules={[
                      {
                        required: true,
                        message: "Please input Sim Number!",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={11}>
                  <Form.Item
                    label="Chip Id"
                    name="chipId"
                    rules={[
                      {
                        required: true,
                        message: "Please input chip Id!",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={11}>
                  <Form.Item
                    label="MNO SiteId"
                    name="mnoSiteId"
                    rules={[
                      {
                        required: true,
                        message: "Please input mno SiteId!",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>

                <Col span={11}>
                  <Form.Item
                    label="Tower Co SiteId"
                    name="ftbSiteId"
                    rules={[
                      {
                        required: true,
                        message: "Please input Tower Co SiteId",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={11}>
                  <Space
                    key="isSmuLock-isBms"
                    className="flex mb-8"
                    align="baseline"
                    size="large"
                  >
                    <Form.Item
                      label="Is SMU Lock"
                      name="isSmuLock"
                      valuePropName="checked"
                    >
                      <Switch
                        checkedChildren="True"
                        unCheckedChildren="False"
                      />
                    </Form.Item>
                    <Form.Item
                      name="isBms"
                      label="Is BMS"
                      valuePropName="checked"
                    >
                      <Switch
                        checkedChildren="True"
                        unCheckedChildren="False"
                      />
                    </Form.Item>
                    <Form.Item
                      name="hasSolar"
                      label="Has Solar"
                      valuePropName="checked"
                    >
                      <Switch
                        checkedChildren="True"
                        unCheckedChildren="False"
                      />
                    </Form.Item>
                  </Space>
                </Col>
                <Col span={4}>
                  <Form.Item
                    label="DC Voltage"
                    name="dcVoltage"
                    rules={[
                      {
                        required: true,
                        message: "Please input DCVoltage!",
                      },
                    ]}
                  >
                    <InputNumber />
                  </Form.Item>
                </Col>
                <Col span={5}>
                  <Form.Item
                    label="Llvd Voltage"
                    name="llvdVoltage"
                    rules={[
                      {
                        required: true,
                        message: "Please input llvdVoltage!",
                      },
                    ]}
                  >
                    <InputNumber />
                  </Form.Item>
                </Col>
              </Row>

              <Row justify="space-between">
                <Col span={11}>
                  <Form.List name="tenantsLoad">
                    {(fields, { add, remove }) => (
                      <>
                        {fields.map(({ key, name, ...restField }) => (
                          <Space key={key}>
                            <Form.Item
                              {...restField}
                              name={[name, "tenantId"]}
                              rules={[
                                { required: true, message: "Missing tenant" },
                              ]}
                              label="Tenant"
                              className={styles.width200}
                            >
                              <Select
                                allowClear
                                showSearch
                                optionFilterProp="children"
                                loading={tenants.isFetching}
                                disabled={tenants.isFetching}
                              >
                                {tenantsData &&
                                  tenantsData.map((item: any) => (
                                    <Select.Option value={item?.tenant.id}>
                                      {item?.tenant.name}
                                    </Select.Option>
                                  ))}
                              </Select>
                            </Form.Item>
                            <Form.Item
                              {...restField}
                              name={[name, "maxLoadValue"]}
                              rules={[
                                {
                                  required: true,
                                  message: "Missing maxLoad Value",
                                },
                              ]}
                              label="Max Load Value"
                            >
                              <InputNumber />
                            </Form.Item>
                            <Form.Item
                              className={styles.formElementHide}
                              {...restField}
                              name={[name, "id"]}
                            >
                              <InputNumber />
                            </Form.Item>
                            <MinusCircleOutlined onClick={() => remove(name)} />
                            &nbsp;&nbsp;
                          </Space>
                        ))}
                        <Form.Item>
                          <Button
                            type="dashed"
                            onClick={() => add()}
                            block
                            icon={<PlusOutlined />}
                          >
                            Add Tenant Load
                          </Button>
                        </Form.Item>
                      </>
                    )}
                  </Form.List>
                </Col>
                <Col span={11}>
                  <Form.List name="batteries">
                    {(fields, { add, remove }) => (
                      <>
                        {fields.map(({ key, name, ...restField }) => (
                          <Space key={key}>
                            <Form.Item
                              {...restField}
                              name={[name, "batteryNumber"]}
                              rules={[
                                {
                                  required: true,
                                  message: "Missing Battery Number",
                                },
                              ]}
                              label="Battery Number"
                            >
                              <InputNumber />
                            </Form.Item>
                            <MinusCircleOutlined onClick={() => remove(name)} />
                            &nbsp;&nbsp;
                          </Space>
                        ))}
                        <Form.Item>
                          <Button
                            type="dashed"
                            onClick={() => add()}
                            block
                            icon={<PlusOutlined />}
                          >
                            Add Battery
                          </Button>
                        </Form.Item>
                      </>
                    )}
                  </Form.List>
                </Col>
              </Row>

              {error && error?.message && (
                <Alert
                  message={error?.message}
                  banner
                  type="error"
                  closable
                />
              )}
              <br />
              <Form.Item>
                <Space>
                  <Button
                    loading={createEditTower.isPending}
                    htmlType="submit"
                    disabled={tower.isLoading}
                    type={tower.isLoading ? "default" : "primary"}
                  >
                    {tower.isLoading ? (
                      <>
                        Loading...
                        <Spin />
                      </>
                    ) : (
                      "Submit"
                    )}
                  </Button>
                  <Button onClick={onClose}>Close</Button>
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </div>
      </div>
    </PageFormat>
  );
}
