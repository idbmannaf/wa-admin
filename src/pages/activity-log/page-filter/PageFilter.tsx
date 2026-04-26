import { ACTIONS, RESOURCE_TYPE } from "@/constants/filter";
import { QueryResult, useData } from "@/hooks";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import { getAllUsers } from "@/pages/companies-users/apis";
import * as companiesApi from "@/pages/companies/apis";
import * as companiesType from "@/pages/companies/type";
import { UtilDateHelper, UtilHelper } from "@/utils";
import { useQuery } from "@tanstack/react-query";
import type { GetProps } from "antd";
import { Button, Col, DatePicker, Form, Row, Select, Space } from "antd";
import dayjs from "dayjs";
import qs from "query-string";
import { useCallback, useEffect } from "react";
import { createSearchParams, useLocation, useNavigate } from "react-router-dom";
import styles from "./PageFilter.module.scss";
type RangePickerProps = GetProps<typeof DatePicker.RangePicker>;

interface IProps {
  companyMember?: boolean;
  resourceType?: boolean;
  actions?: boolean;
  company?: boolean;
  span?: number;
  start_at?: boolean;
  end_at?: boolean;
  showTime?: boolean;
}

export default function PageFilter({
  companyMember = false,
  resourceType = false,
  actions = false,
  company = false,
  span = 4,
  start_at = false,
  end_at = false,
  showTime = true,
}: IProps) {
  const { width } = useWindowDimensions();
  const [form] = Form.useForm();
  const location = useLocation();
  const navigate = useNavigate();

  const disabledDate: RangePickerProps["disabledDate"] = (current) => {
    // Can not select days before today and today
    return current && current > dayjs().endOf("day");
  };

  /** Companies Data */
  const companies: QueryResult = useQuery({
    queryKey: ["companies", { isActive: true }],
    queryFn: ({ queryKey }) => companiesApi.getAllCompanies(queryKey[1]),
  });
  const { data: companiesData } = useData(companies);

  /** Companies Member Data */
  const companiesMember: QueryResult = useQuery({
    queryKey: ["all-users"],
    queryFn: () => getAllUsers(),
    enabled: Boolean(companyMember),
  });
  const { data: companiesMemberData } = useData(companiesMember);

  const onFinish = (values: any) => {
    const currentSearch = qs.parse(location.search);

    if (values?.actions && Array.isArray(values?.actions)) {
      values.actions = values?.actions.join(",");
    }

    if (values?.fromDate) {
      values.fromDate = UtilDateHelper.utcFormatDate(values?.fromDate);
    }

    if (values?.toDate) {
      values.toDate = UtilDateHelper.utcFormatDate(values?.toDate);
    }

    const searchQueries = {
      ...currentSearch,
      ...values,
    };
    searchQueries && UtilHelper.removeUndefined(searchQueries);

    const search = createSearchParams(searchQueries).toString();

    navigate(
      {
        pathname: location.pathname,
        search,
      },
      { replace: true }
    );
  };

  const handleClearFilters = useCallback(() => {
    navigate(
      {
        pathname: location.pathname,
        search: "",
      },
      { replace: true }
    );
  }, [location.pathname, navigate]);

  useEffect(() => {
    const searchQueries: any = {
      ...qs.parse(location.search),
    };

    form.setFieldsValue({
      userId: searchQueries?.userId,
      resourceType: searchQueries?.resourceType,
      companyId: searchQueries?.companyId,
      actions: searchQueries?.actions ? searchQueries?.actions.split(",") : [],
      fromDate:
        searchQueries &&
        searchQueries.fromDate &&
        dayjs(new Date(searchQueries.fromDate.toLocaleString())),
      toDate:
        searchQueries &&
        searchQueries.toDate &&
        dayjs(new Date(searchQueries.toDate.toLocaleString())),
    });
  }, [location.search]);

  return (
    <Form
      name="filter"
      onFinish={onFinish}
      autoComplete="off"
      form={form}
      layout="vertical"
    >
      <Row gutter={[16, 16]} className={styles.pageFilter}>
        {companyMember && (
          <Col span={width < 640 ? 12 : span}>
            <Form.Item name="userId">
              <Select
                placeholder="Select User"
                optionFilterProp="children"
                allowClear
                showSearch
                loading={companiesMember.isFetching}
                disabled={companiesMember.isFetching}
              >
                {companiesMemberData &&
                  companiesMemberData.map(
                    (member: { id: number; name: string }) => (
                      <Select.Option value={member.id.toString()}>
                        {member?.name}
                      </Select.Option>
                    )
                  )}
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
              >
                {companiesData &&
                  companiesData.map((company: companiesType.CompaniesType) => (
                    <Select.Option value={company.id.toString()}>
                      {company.name}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}

        {resourceType && (
          <Col span={width < 640 ? 12 : span}>
            <Form.Item name="resourceType">
              <Select
                placeholder="Resource Type"
                optionFilterProp="children"
                allowClear
                showSearch
              >
                {RESOURCE_TYPE &&
                  RESOURCE_TYPE.map(
                    (resource: { value: string; name: string }) => (
                      <Select.Option value={resource.value}>
                        {resource?.name}
                      </Select.Option>
                    )
                  )}
              </Select>
            </Form.Item>
          </Col>
        )}

        {actions && (
          <Col span={width < 640 ? 12 : span}>
            <Form.Item name="actions">
              <Select
                placeholder="Actions"
                optionFilterProp="children"
                allowClear
                showSearch
              // mode="multiple"
              >
                {ACTIONS &&
                  ACTIONS.map((action: { value: string; name: string }) => (
                    <Select.Option value={action.value}>
                      {action?.name}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          </Col>
        )}

        {start_at && (
          <Col span={width < 640 ? 12 : span}>
            <Form.Item name="fromDate">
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
          <Col span={width < 640 ? 12 : span}>
            <Form.Item name="toDate">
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
        </Row>
      </Form.Item>
    </Form>
  );
}
