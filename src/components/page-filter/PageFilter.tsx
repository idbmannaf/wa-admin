import * as clustersApi from "@/common-apis/clustersApi";
import * as regionsApi from "@/common-apis/regionsApi";
import * as zonesApi from "@/common-apis/zoneApi";
import DownloadAlarmListData from "@/components/download-data/DownloadAlarmList";
import { AlarmType, Alarms } from "@/constants/alarm";
import { OFF_ON_STATUS, SEVERITY_TYPE, STATUS } from "@/constants/filter";
import * as Hooks from "@/hooks";
import * as companiesApi from "@/pages/companies/apis";
import * as companiesType from "@/pages/companies/type";
import { getAllTowers } from "@/pages/towers/apis";
import { PRIVATE_ROUTERS } from "@/routers/private";
import { useSearch } from "@/state/search";
import { UtilDateHelper, UtilHelper } from "@/utils";
import dayjs from "@/utils/dayjs-config.tsx";
import { useQuery } from "@tanstack/react-query";
import type { CheckboxProps, GetProp, GetProps, MenuProps } from "antd";
import {
  Button,
  Checkbox,
  Col,
  DatePicker,
  Divider,
  Dropdown,
  Form,
  Input,
  Menu,
  Row,
  Select,
  Space,
} from "antd";
import { debounce } from "lodash";
import qs from "query-string";
import { useCallback, useEffect, useState } from "react";
import { createSearchParams, useLocation, useNavigate } from "react-router-dom";
import DownloadOfflineHistoryList from "../download-data/DownloadOfflineHistoryList";
import styles from "./PageFilter.module.scss";

interface IProps {
  company?: boolean;
  zone?: boolean;
  cluster?: boolean;
  region?: boolean;
  tower?: boolean;
  chipId?: boolean;
  status?: boolean;
  off_on_status?: boolean;
  start_at?: boolean;
  end_at?: boolean;
  alarm?: boolean;
  alert_type?: boolean;
  showTime?: boolean;
  severityType?: boolean;
  span?: number;
  columns?: string[];
  defaultColumns?: string[];
}

type CheckboxValueType = GetProp<typeof Checkbox.Group, "value">[number];
type RangePickerProps = GetProps<typeof DatePicker.RangePicker>;

const CheckboxGroup = Checkbox.Group;

export default function PageFilter({
  company = false,
  zone = false,
  cluster = false,
  tower = false,
  chipId = false,
  region = false,
  status = false,
  off_on_status = false,
  alarm = false,
  alert_type = false,
  start_at = false,
  end_at = false,
  showTime = true,
  severityType = false,
  span = 4,
  columns = [],
  defaultColumns = [],
}: IProps) {
  const [form] = Form.useForm();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchTowerId, setSearchTowerId] = useState<undefined | string>(
    undefined
  );
  const [towersData, setTowersData] = useState<any[]>([]);

  const locationSearch: any = qs.parse(location.search);
  const locationTableColumns: string[] = locationSearch?.tableColumns
    ? locationSearch?.tableColumns.split(",")
    : [];

  const [checkedList, setCheckedList] = useState<CheckboxValueType[]>(
    locationTableColumns.length > 0 ? locationTableColumns : defaultColumns
  );

  const [selectedComapnyId, setCompanyId] = useState<undefined | number>(
    undefined
  );

  const [selectedRegionId, setRegionId] = useState<undefined | number>(
    undefined
  );
  const [selectedZoneId, setZoneId] = useState<undefined | number>(undefined);

  const checkAll = columns.length === checkedList.length;
  const indeterminate =
    checkedList.length > 0 && checkedList.length < columns.length;

  const {
    clearAll,
    search: querySearch,
    addSearch,
  } = useSearch((state: any) => {
    return {
      clearAll: state.clearAll,
      search: state.search,
      addSearch: state.addSearch,
    };
  });

  /** Companies Data */
  const companies: Hooks.QueryResult = useQuery({
    queryKey: ["companies", { isActive: true }],
    queryFn: ({ queryKey }) => companiesApi.getAllCompanies(queryKey[1]),
    enabled: Boolean(company),
  });
  const { data: companiesData } = Hooks.useData(companies);

  /** Tower Data */
  /** Tower Data */
  const towers: Hooks.QueryResult = useQuery({
    queryKey: ["towers", { mnoSiteId: searchTowerId }],
    queryFn: ({ queryKey }) => getAllTowers(queryKey[1]),
    enabled: Boolean(tower) && !!searchTowerId,
  });
  const { data: searchTowersData } = Hooks.useData(towers);

  /** Regions Data */
  const regions: Hooks.QueryResult = useQuery({
    queryKey: ["regions", { isActive: true, companyId: selectedComapnyId }],
    queryFn: ({ queryKey }) => regionsApi.getAllRegions(queryKey[1]),
    enabled: Boolean(region) && Boolean(selectedComapnyId),
  });
  const { data: regionsData } = Hooks.useData(regions);

  /** Zones Data */
  const zones: Hooks.QueryResult = useQuery({
    queryKey: ["zones", { isActive: true, regionId: selectedRegionId }],
    queryFn: ({ queryKey }) => zonesApi.getAllZones(queryKey[1]),
    enabled: Boolean(zone) && Boolean(selectedRegionId),
  });
  const { data: zonesData } = Hooks.useData(zones);

  /** Clusters Data */
  const clusters: Hooks.QueryResult = useQuery({
    queryKey: ["clusters", { isActive: true, zoneId: selectedZoneId }],
    queryFn: ({ queryKey }) => clustersApi.getAllClusters(queryKey[1]),
    enabled: Boolean(cluster) && Boolean(selectedZoneId),
  });
  const { data: clustersData } = Hooks.useData(clusters);

  const handleClearFilters = useCallback(() => {
    clearAll();
    setRegionId(undefined);
    setZoneId(undefined);
    form.resetFields();
    setCheckedList(defaultColumns);
    navigate(
      {
        pathname: location.pathname,
        search: "",
      },
      { replace: true }
    );
  }, [location.pathname, navigate, clearAll, setCheckedList]);

  const onChange = (list: CheckboxValueType[]) => {
    setCheckedList(list);
  };

  const onCheckAllChange: CheckboxProps["onChange"] = (e) => {
    setCheckedList(e.target.checked ? columns : []);
  };

  const handleCompany = (comapnyId: number) => {
    setCompanyId(comapnyId);
    setRegionId(undefined);
    form.setFieldsValue({ regionId: null, zoneId: null, clusterId: null });
  };

  const handleRegion = (regionId: number) => {
    setRegionId(regionId);
    form.setFieldsValue({ zoneId: null, clusterId: null });

  };

  const handleZone = (zoneId: number) => {
    setZoneId(zoneId);
    form.setFieldsValue({ clusterId: null });

  };

  const items: MenuProps["items"] = [
    {
      label: (
        <Menu className={styles.pageFilterWidth}>
          <Menu.ItemGroup key="1">
            <>
              <Checkbox
                indeterminate={indeterminate}
                onChange={onCheckAllChange}
                checked={checkAll}
              >
                Check all
              </Checkbox>
              <Divider />
              <CheckboxGroup
                options={columns}
                value={checkedList}
                onChange={onChange}
              />
            </>
          </Menu.ItemGroup>
        </Menu>
      ),
      key: "1",
    },
  ];

  const onFinish = (values: any) => {
    let columnsList: any = {};
    const currentSearch = qs.parse(location.search);

    delete currentSearch?.tableColumns;

    if (checkedList && checkedList.length > 0) {
      columnsList["tableColumns"] = checkedList.join(",");
    }

    if (values?.startDate) {
      values.startDate = UtilDateHelper.utcFormatDate(values?.startDate);
    }

    if (values?.endDate) {
      values.endDate = UtilDateHelper.utcFormatDate(values?.endDate);
    }

    const searchQueries = {
      ...currentSearch,
      ...values,
      ...columnsList,
    };
    searchQueries && UtilHelper.removeUndefined(searchQueries);

    const search = createSearchParams(searchQueries).toString();
    addSearch(search);

    navigate({
      pathname: location.pathname,
      search,
    });
  };

  // eslint-disable-next-line arrow-body-style
  const disabledDate: RangePickerProps["disabledDate"] = (current) => {
    // Can not select days before today and today
    return current && current > dayjs().endOf("day");
  };

  const handleTowerSearch = debounce((towerId: string) => {
    setSearchTowerId(towerId);
  }, 700);

  useEffect(() => {
    const searchQueries = {
      ...qs.parse(querySearch),
      ...qs.parse(location.search),
    };
    form.setFieldsValue({
      companyId: searchQueries?.companyId,
      zoneId: searchQueries?.zoneId,
      clusterId: searchQueries?.clusterId,
      mnoSiteId: searchQueries?.mnoSiteId,
      severityType: searchQueries?.severityType,
      alarmName: searchQueries?.alarmName,
      isActive:
        searchQueries?.isActive === "true"
          ? true
          : searchQueries?.isActive === "false"
            ? false
            : undefined,
      isSeen:
        searchQueries?.isSeen === "true"
          ? true
          : searchQueries?.isSeen === "false"
            ? false
            : undefined,
      isOnline:
        searchQueries?.isOnline === "true"
          ? true
          : searchQueries?.isOnline === "false"
            ? false
            : undefined,
      startDate:
        searchQueries &&
        searchQueries.startDate &&
        dayjs(new Date(searchQueries.startDate.toLocaleString())),
      endDate:
        searchQueries &&
        searchQueries.endDate &&
        dayjs(new Date(searchQueries.endDate.toLocaleString())),
    });
  }, [location.search, querySearch]);

  useEffect(() => {
    if (
      searchTowersData &&
      Array.isArray(searchTowersData) &&
      searchTowersData.length > 0
    ) {
      setTowersData(searchTowersData);
    }
  }, [searchTowersData]);


  const getCurrentFiltersForDownloadOfflineHistory = () => {
    const formValues = form.getFieldsValue();
    return {
      companyId: formValues.companyId,
      startDate: formValues.startDate?.toISOString(),
      endDate: formValues.endDate?.toISOString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
  };


  return (
    <Form
      name="filter"
      onFinish={onFinish}
      autoComplete="off"
      form={form}
      layout="vertical"
    >
      <Row gutter={[16, 16]} className={styles.pageFilter}>
        {status && (
          <Col span={span}>
            <Form.Item name="isActive">
              <Select
                placeholder="Is Active"
                allowClear
                optionFilterProp="children"
              >
                {STATUS &&
                  STATUS.map((status: { value: boolean; name: string }) => (
                    <Select.Option key={status.value.toString()} value={status.value}>
                      {status.name}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}
        {off_on_status && (
          <Col span={span}>
            <Form.Item name="isOnline">
              <Select
                placeholder="Is Online"
                allowClear
                optionFilterProp="children"
              >
                {OFF_ON_STATUS &&
                  OFF_ON_STATUS.map(
                    (status: { value: boolean; name: string }) => (
                      <Select.Option key={status.value.toString()} value={status.value}>
                        {status.name}
                      </Select.Option>
                    )
                  )}
              </Select>
            </Form.Item>
          </Col>
        )}

        {alarm && (
          <Col span={span}>
            <Form.Item name="alarmName">
              <Select
                placeholder="Alarm"
                allowClear
                optionFilterProp="children"
              >
                {Alarms &&
                  Alarms.map((alarm: { uniqueName: string; name: string }) => (
                    <Select.Option value={alarm.uniqueName}>
                      {alarm.name}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}

        {severityType && (
          <Col span={span}>
            <Form.Item name="severityType">
              <Select
                placeholder="Severity Type"
                allowClear
                optionFilterProp="children"
              >
                {SEVERITY_TYPE &&
                  SEVERITY_TYPE.map((type: { value: string; name: string }) => (
                    <Select.Option value={type.value}>
                      {type.name}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}

        {alert_type && (
          <Col span={span}>
            <Form.Item name="type">
              <Select
                placeholder="Alarm Type"
                allowClear
                optionFilterProp="children"
              >
                {AlarmType &&
                  AlarmType.map((type: { value: string; name: string }) => (
                    <Select.Option value={type.value}>
                      {type.name}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}
        {company && (
          <Col span={span}>
            <Form.Item name="companyId">
              <Select
                loading={companies.isFetching}
                placeholder="Company"
                allowClear
                showSearch
                optionFilterProp="children"
                disabled={companies.isFetching}
                onChange={handleCompany}
              >
                {companiesData &&
                  companiesData.map((company: companiesType.CompaniesType) => (
                    <Select.Option key={company.id} value={company.id.toString()}>
                      {company.name}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}
        {region && (
          <Col span={span}>
            <Form.Item name="regionId">
              <Select
                loading={regions.isFetching}
                allowClear
                placeholder="Region"
                showSearch
                optionFilterProp="children"
                disabled={regions.isFetching || !selectedComapnyId}
                onChange={handleRegion}
              >
                {regionsData &&
                  regionsData.map((region: { id: number; title: string }) => (
                    <Select.Option key={region.id} value={region.id.toString()}>
                      {region.title}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}
        {zone && (
          <Col span={span}>
            <Form.Item name="zoneId">
              <Select
                loading={zones.isFetching}
                allowClear
                showSearch
                placeholder="Zone"
                optionFilterProp="children"
                disabled={zones.isFetching || !selectedRegionId}
                onChange={handleZone}
              >
                {zonesData &&
                  zonesData.map((zone: { id: number; title: string }) => (
                    <Select.Option key={zone.id} value={zone.id.toString()}>
                      {zone.title}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}

        {cluster && (
          <Col span={span}>
            <Form.Item name="clusterId">
              <Select
                loading={clusters.isFetching}
                allowClear
                showSearch
                placeholder="Cluster"
                optionFilterProp="children"
                disabled={clusters.isFetching || !selectedZoneId}
              >
                {clustersData &&
                  clustersData.map((cluster: { id: number; title: string }) => (
                    <Select.Option key={cluster.id} value={cluster.id.toString()}>
                      {cluster.title}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}
        {tower && (
          <Col span={span}>
            <Form.Item name="mnoSiteId">
              <Select
                loading={towers.isLoading}
                allowClear
                showSearch
                placeholder="Tower"
                onSearch={handleTowerSearch}
              >
                {towersData &&
                  towersData.map((tower: { id: number; mnoSiteId: string }) => (
                    <Select.Option key={tower.id} value={tower.mnoSiteId}>
                      {tower.mnoSiteId}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}

        {chipId && (
          <Col span={span}>
            <Form.Item name="chipId">
             <Input type="text" placeholder="Enter ChipID" />
            </Form.Item>
          </Col>
        )
        
        }
        {start_at && (
          <Col span={span}>
            <Form.Item name="startDate">
              <DatePicker
                format={showTime ? "DD-MM-YYYY HH:mm" : ""}
                showTime={showTime}
                placeholder={`Start Date ${showTime ? "& Time" : ""}`}
                disabledDate={disabledDate}
              />
            </Form.Item>
          </Col>
        )}
        {end_at && (
          <Col span={span}>
            <Form.Item name="endDate">
              <DatePicker
                format={showTime ? "DD-MM-YYYY HH:mm" : ""}
                showTime={showTime}
                placeholder={`End Date ${showTime ? "& Time" : ""}`}
                disabledDate={disabledDate}
              />
            </Form.Item>
          </Col>
        )}
      </Row>

      {(company || zone || cluster || region || status || off_on_status) && (
        <Form.Item className={styles.pageFilterActions}>
          <Row justify="space-between">
            <Space>
              <Button
                className="btn btn-primary waves-effect waves-light"
                type="primary"
                htmlType="submit"
              >
                Apply Filters
              </Button>
              <Button
                className="btn btn-secondary waves-effect waves-light"
                type="primary"
                onClick={handleClearFilters}
              >
                Clear Filters
              </Button>
            </Space>

            <Space>
              {location.pathname === PRIVATE_ROUTERS.ALARMS_SCREEN.path && (
                <DownloadAlarmListData />
              )}

              {location.pathname === PRIVATE_ROUTERS.OFFLINE_HISTORIES_SCREEN.path && (
                <DownloadOfflineHistoryList
                  filters={getCurrentFiltersForDownloadOfflineHistory()}
                />
              )}
              {columns && columns.length > 0 && (
                <Dropdown trigger={["click"]} menu={{ items }}>
                  <Button
                    className="btn btn-secondary waves-effect waves-light"
                    onClick={(e) => e.preventDefault()}
                  >
                    <i className="ti-settings"></i>
                    {/* <Space>Select Columns</Space> */}
                  </Button>
                </Dropdown>
              )}
            </Space>
          </Row>
        </Form.Item>
      )}
    </Form>
  );
}
