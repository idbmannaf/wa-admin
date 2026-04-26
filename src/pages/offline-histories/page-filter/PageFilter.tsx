import DownloadOfflineHistoryList from "@/components/download-data/DownloadOfflineHistoryList";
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
  Menu,
  Row,
  Select,
  Space,
} from "antd";
import { debounce } from "lodash";
import qs from "query-string";
import { useCallback, useEffect, useState } from "react";
import { createSearchParams, useLocation, useNavigate } from "react-router-dom";
import styles from "./PageFilter.module.scss";

interface IProps {
  company?: boolean;
  tower?: boolean;
  start_at?: boolean;
  end_at?: boolean;
  showTime?: boolean;
  span?: number;
  columns?: string[];
  defaultColumns?: string[];
}

type CheckboxValueType = GetProp<typeof Checkbox.Group, "value">[number];
type RangePickerProps = GetProps<typeof DatePicker.RangePicker>;

const CheckboxGroup = Checkbox.Group;

export default function PageFilter({
  company = false,
  tower = false,
  start_at = false,
  end_at = false,
  showTime = true,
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


  const handleClearFilters = useCallback(() => {
    clearAll();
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
    console.log(values);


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

  const getCurrentFiltersForDownload = () => {
    const formValues = form.getFieldsValue();
    return {
      companyId: formValues.companyId,
      startDate: formValues.startDate?.toISOString(),
      endDate: formValues.endDate?.toISOString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
  };


  useEffect(() => {
    const searchQueries = {
      ...qs.parse(querySearch),
      ...qs.parse(location.search),
    };
    form.setFieldsValue({
      companyId: searchQueries?.companyId,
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

  return (
    <Form
      name="filter"
      onFinish={onFinish}
      autoComplete="off"
      form={form}
      layout="vertical"
    >
      <Row gutter={[16, 16]} className={styles.pageFilter}>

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
                    <Select.Option value={tower.mnoSiteId}>
                      {tower.mnoSiteId}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}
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

      {(company || tower) && (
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
              {location.pathname === PRIVATE_ROUTERS.OFFLINE_HISTORIES_SCREEN.path && (
                <DownloadOfflineHistoryList
                  filters={getCurrentFiltersForDownload()}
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
