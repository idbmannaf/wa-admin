import { Button, message, Table } from "antd";
import { useQuery } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import { useSearch, useData, QueryResult, useFilterColumn } from "@/hooks";
import AlarmTable from "@/components/sortable-table/SortableTable";
import PageFilters from "@/components/page-filter/PageFilter";
import Card from "@/components/card/Card";
import { UtilDateHelper } from "@/utils";
import { getTemporaryDisabledAlarms } from "../apis";
import { TemporaryDisabledAlarmType } from "../type";
import {
    AlarmDefaultColumns
} from "../constant";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import { RoutePermission } from "@/routers/private/PrivateRouteRender";
import { UserPermissions } from "@/identity/scopes";
import * as towersApi from "../../../towers/details/apis";


export default function TemporaryDisabledAlarmTable() {
    const currentSearch = useSearch();
    const Columns = useFilterColumn(AlarmDefaultColumns);

    const temporaryDisabledAlarm: QueryResult = useQuery({
        queryKey: [
            `${PRIVATE_ROUTERS.TEMPORARY_DISABLED_ALARMS_SCREEN.title}-${currentSearch.mnoSiteId}`,
            currentSearch,
        ],
        queryFn: ({ queryKey }) => getTemporaryDisabledAlarms(queryKey[1]),
    });

    const { data: alarmsData, meta: alarmsMeta } = useData(temporaryDisabledAlarm);


    const onChangeClearTemporaryCloser = (towerId: string | number, temporary_closer_item_id: string | number) => {
        towersApi.enableTemporaryCloser({ towerId: towerId, id: temporary_closer_item_id }).then(() => {
            temporaryDisabledAlarm.refetch();
            message.success({ content: 'Alarm status updated successfully', key: 'alarmUpdate', duration: 2 });
        }).catch(error => {
            message.error({ content: 'Failed to update alarm status', key: 'alarmUpdate', duration: 2 });

            console.error("Error clearing temporary closer:", error.getMessage ? error.getMessage() : error);
        })
    };
    return (
        <Card>
            <TableTopContent title="Temporary Disabled Alarms Table" />

            <PageFilters
                status
                company
                chipId
                span={6}

            />

            <AlarmTable
                dataSource={alarmsData ?? []}
                loading={temporaryDisabledAlarm.isFetching}
                showSizeChanger
                meta={alarmsMeta}
                scroll={1400}
            >
                <Table.Column<TemporaryDisabledAlarmType>
                    key="chipid"
                    title="ChipID"
                    dataIndex="chipid"
                    align="center"
                    render={(_, item: any) => (
                        <>
                            {item?.tower?.chipId}
                        </>
                    )}
                />

                <Table.Column<TemporaryDisabledAlarmType>
                    key="mnoSiteId"
                    title="Site Code"
                    dataIndex="mnoSiteId"
                    align="center"
                    render={(_, item: any) => (
                        <>
                            {item?.tower?.mnoSiteId}
                        </>
                    )}
                />


                <Table.Column<TemporaryDisabledAlarmType>
                    key="company"
                    title="Company Name"
                    dataIndex="company_name"
                    align="center"
                    render={(_, item: any) => (
                        <>
                            {item?.tower?.company?.name}
                        </>
                    )}
                />

                <Table.Column<TemporaryDisabledAlarmType>
                    key="alarm"
                    title="Alarm Name"
                    dataIndex="alarm_name"
                    align="center"
                    render={(_, item: any) => (
                        <>
                            {item?.alarm?.name}
                        </>
                    )}
                />

                <Table.Column<TemporaryDisabledAlarmType>
                    key="closedAt"
                    title="closedAt"
                    dataIndex="closedAt"
                    align="center"
                    render={(_, item: any) => (
                        UtilDateHelper.fullDataTimeHandler(item?.closedAt)
                    )}
                />

                {
                    RoutePermission([UserPermissions.TOWER_UPDATE]) && <Table.Column<TemporaryDisabledAlarmType>
                        key="action"
                        title="Action"
                        dataIndex="action"
                        align="center"
                        render={(_, item: any) => (
                            item.isActive && <Button onClick={() => onChangeClearTemporaryCloser(item.towerId, item.id)} className="btn btn-danger ">
                                Enable
                            </Button>
                        )}
                    />
                }


            </AlarmTable>
        </Card>
    );
}
