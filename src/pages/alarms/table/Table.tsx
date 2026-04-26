import { Table } from "antd";
import { useQuery } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import { useSearch, useData, QueryResult, useFilterColumn } from "@/hooks";
import AlarmTable from "@/components/sortable-table/SortableTable";
import PageFilters from "@/components/page-filter/PageFilter";
import Card from "@/components/card/Card";
import { UtilDateHelper } from "@/utils";
import { getAlarms } from "../apis";
import { AlarmType } from "../type";
import {
  AlarmColumns,
  AlarmDefaultColumns,
  AlarmTableColumns,
} from "../constant";
import { getAlarmType } from "../helpers";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import {capitalize} from "lodash";

export default function AlarmsTable() {
  const currentSearch = useSearch();
  const Columns = useFilterColumn(AlarmDefaultColumns);

  const alarms: QueryResult = useQuery({
    queryKey: [
      `${PRIVATE_ROUTERS.ALARMS_SCREEN.title}-${currentSearch.mnoSiteId}`,
      currentSearch,
    ],
    queryFn: ({ queryKey }) => getAlarms(queryKey[1]),
  });

  const { data: alarmsData, meta: alarmsMeta } = useData(alarms);

  return (
    <Card>
      <TableTopContent title="Alarms Table" />

      <PageFilters
        status
        company
        zone
        tower
        cluster
        region
        alarm
        start_at
        severityType
        end_at
        span={6}
        columns={AlarmTableColumns}
        defaultColumns={AlarmDefaultColumns}
      />

      <AlarmTable
        dataSource={alarmsData ?? []}
        loading={alarms.isLoading}
        showSizeChanger
        meta={alarmsMeta}
        scroll={1400}
      >
        {Columns.includes(AlarmColumns.id) && (
          <Table.Column<AlarmType>
            key="id"
            title="Site Code"
            width={200}
            dataIndex="id"
            align="center"
            render={(_, item: any) => (
              <>
                {item?.tower?.mnoSiteId}
              </>
            )}
          />
        )}
        {Columns.includes(AlarmColumns.alarmName) && (
          <Table.Column<AlarmType>
            key="name"
            title="Name"
            align="center"
            dataIndex="name"
            render={(_, item) => item?.alarm?.name}
          />
        )}

        {Columns.includes(AlarmColumns.severityType) && (
          <Table.Column<AlarmType>
            key="severityType"
            title="Severity Type"
            align="center"
            dataIndex="severityType"
            render={(_, item) => item?.alarm?.severityType ? capitalize(item?.alarm?.severityType) : "---"}
          />
        )}

        {Columns.includes(AlarmColumns.type) && (
          <Table.Column<AlarmType>
            key="type"
            title="Type"
            align="center"
            dataIndex="type"
            render={(_, item) => getAlarmType(item?.alarm?.type)}
          />
        )}

        {Columns.includes(AlarmColumns.source) && (
          <Table.Column<AlarmType>
            key="source"
            title="Source"
            dataIndex="source"
            width={100}
            align="center"
            render={(_, item) =>
              !!item?.alarm?.source ? item?.alarm?.source : "---"
            }
          />
        )}

        {Columns.includes(AlarmColumns.duration) && (
          <Table.Column<AlarmType>
            key="duration"
            title="Duration"
            align="center"
            width={100}
            render={(_, item: any) =>
              !!item?.duration ? item?.duration : "---"
            }
          />
        )}

        {Columns.includes(AlarmColumns.seen) && (
          <Table.Column<AlarmType>
            key="isSeen"
            title="Seen"
            width={100}
            align="center"
            sorter
            render={(_, item) => (item?.isSeen ? "Yes" : "No")}
          />
        )}

        {Columns.includes(AlarmColumns.active) && (
          <Table.Column<AlarmType>
            key="isActive"
            title="Active"
            width={100}
            align="center"
            render={(_, item) => (item?.isActive ? "Active" : "Inactive")}
          />
        )}

        {Columns.includes(AlarmColumns.startedAt) && (
          <Table.Column<AlarmType>
            key="createdAt"
            title="Started At"
            dataIndex="createdAt"
            width={160}
            align="center"
            sorter
            render={(_, item: any) =>
              !!item?.startedAt
                ? UtilDateHelper.fullDataTimeHandler(item?.startedAt)
                : "---"
            }
          />
        )}

        {Columns.includes(AlarmColumns.endedAt) && (
          <Table.Column<AlarmType>
            key="endedAt"
            title="Ended At"
            width={160}
            dataIndex="endedAt"
            align="center"
            render={(_, item: any) =>
              !!item?.endedAt
                ? UtilDateHelper.fullDataTimeHandler(item?.endedAt)
                : "---"
            }
          />
        )}

        {/* <Table.Column<AlarmType>
          key="actions"
          title="Actions"
          fixed="right"
          width={80}
          render={(_, alarm) => (
            <TableActions title="alarm" detailPath={`/alarms/${alarm.id}`} />
          )}
        /> */}
      </AlarmTable>
    </Card>
  );
}
