import { Table, Popover } from "antd";
import { useQuery } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import ActivityLogTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import * as Hooks from "@/hooks";
import { getActivityLogs } from "../apis";
import PageFilters from "../page-filter/PageFilter";
import { UtilDateHelper } from "@/utils";
import { capitalize } from "lodash";
import { useLocation } from "react-router-dom";
import qs from "query-string";

export default function ActivityLog() {
  const location = useLocation();
  const currentSearch = qs.parse(location.search);

  const logs: Hooks.QueryResult = useQuery({
    queryKey: [PRIVATE_ROUTERS.ACTIVITY_LOG_SCREEN.title, currentSearch],
    queryFn: ({ queryKey }) => getActivityLogs(queryKey[1]),
  });

  const { data: logsData, meta: logsMeta } = Hooks.useData(logs);

  return (
    <div className="card">
      <div className="card-body">
        <TableTopContent title="Activity Log Table" />

        <PageFilters
          start_at
          end_at
          company
          companyMember
          resourceType
          actions
          span={6}
          showTime={false}
        />

        <ActivityLogTable
          dataSource={logsData ?? []}
          loading={logs.isLoading}
          showSizeChanger
          meta={logsMeta}
          scroll={1600}
        >
          <Table.Column
            key="resourceType"
            title="Resource Type"
            dataIndex="resourceType"
            align="center"
            render={(_, item: any) => capitalize(item.resourceType)}
          />

          <Table.Column
            key="action"
            sorter
            title="Action"
            dataIndex="action"
            align="center"
            width={150}
            render={(_, item: any) => capitalize(item.action)}
          />

          <Table.Column
            key="user_name"
            title="User Name"
            dataIndex="user_name"
            align="center"
            render={(_, item: any) => item?.user?.name ?? "---"}
          />

          <Table.Column
            key="resourceName"
            title="Resource Name"
            dataIndex="resourceName"
            align="center"
            render={(_, item: any) => {
              const content = (
                <>
                  {item && item?.metadata && item?.metadata?.changes && (
                    <Table
                      pagination={false}
                      size="small"
                      dataSource={item?.metadata?.changes}
                    >
                      <Table.Column
                        key="field"
                        title="Field"
                        dataIndex="field"
                        align="center"
                        render={(_, item: any) => <b>{item?.field}</b>}
                      />
                      <Table.Column
                        key="newValue"
                        title="New Value"
                        dataIndex="newValue"
                        align="center"
                        render={(_, item: any) => (
                          <b>
                            {item?.newValue
                              ? Array.isArray(item?.newValue)
                                ? JSON.stringify(item?.newValue)
                                : item?.newValue
                              : "---"}
                          </b>
                        )}
                      />
                      <Table.Column
                        key="oldValue"
                        title="Old Value"
                        dataIndex="oldValue"
                        align="center"
                        render={(_, item: any) => (
                          <b>
                            {item?.oldValue
                              ? Array.isArray(item?.oldValue)
                                ? JSON.stringify(item?.oldValue)
                                : item?.oldValue
                              : "---"}
                          </b>
                        )}
                      />
                    </Table>
                  )}
                </>
              );

              return (
                <>
                  {!!item?.metadata?.changes ? (
                    <Popover content={content} title="Changes">
                      <p style={{ color: "#67a8e4", cursor: "pointer" }}>
                        {item?.metadata?.resourceName}
                      </p>
                    </Popover>
                  ) : item?.metadata?.resourceName ? (
                    item?.metadata?.resourceName
                  ) : (
                    "---"
                  )}
                </>
              );
            }}
          />

          <Table.Column
            key="user_email"
            title="User Email"
            dataIndex="user_email"
            align="center"
            render={(_, item: any) => item?.user?.email ?? "---"}
          />

          <Table.Column
            key="createdAt"
            title="Created At"
            dataIndex="createdAt"
            align="center"
            sorter
            width={280}
            render={(_, item: any) =>
              !!item?.createdAt
                ? UtilDateHelper.fullDataTimeHandler(item?.createdAt)
                : "---"
            }
          />
          <Table.Column
            key="company"
            title="Company"
            dataIndex="company"
            render={(_, item: any) => item?.company?.name ?? "---"}
            align="center"
          />

          <Table.Column
            key="description"
            title="Descriptions"
            dataIndex="description"
            align="center"
          />

          {/* <Table.Column
            key="user_roles"
            title="User Roles"
            dataIndex="user_roles"
            align="center"
            render={(_, item: any) => (
              <Flex gap="small" wrap justify="center">
                {item?.user?.roles?.map((role: any) => (
                  <Badge
                    style={{ backgroundColor: "#67a8e4" }}
                    count={role}
                  />
                ))}
              </Flex>
            )}
          /> */}
        </ActivityLogTable>
      </div>
    </div>
  );
}
