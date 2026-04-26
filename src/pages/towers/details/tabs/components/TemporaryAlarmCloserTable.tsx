import { QueryResult, useData } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getTemporaryDisabledAlarm } from "../../apis";
import { Button, Card, message, Table } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import { UtilDateHelper } from "@/utils";
import * as towersApi from "../../apis";
import Loading from "./Loading";
import { RoutePermission } from "@/routers/private/PrivateRouteRender";
import { UserPermissions } from "@/identity/scopes";
import styles from "./ActiveAlarmsTable.module.scss";

export default function TemporaryAlarmCloserTable() {
    const { id: idParam } = useParams<{ id?: string }>();
    const id = Number(idParam);

    const temporaryDisabledAlarm: QueryResult = useQuery({
        queryKey: [`temporary-disabled-alarms`, id],
        queryFn: ({ queryKey }) => getTemporaryDisabledAlarm(queryKey[1]),
        enabled: !isNaN(Number(id)),
        refetchOnWindowFocus: true,
        refetchInterval: 150000, // Refetch every 150 seconds
    });

    const { data: alarmsData } = useData(temporaryDisabledAlarm);

    const onChangeClearTemporaryCloser = (temporary_closer_item_id: string | number) => {

        towersApi.enableTemporaryCloser({ towerId: id, id: temporary_closer_item_id }).then(() => {
            temporaryDisabledAlarm.refetch();
            message.success({ content: 'Alarm status updated successfully', key: 'alarmUpdate', duration: 2 });
        }).catch(error => {
            message.error({ content: 'Failed to update alarm status', key: 'alarmUpdate', duration: 2 });

            console.error("Error clearing temporary closer:", error.getMessage ? error.getMessage() : error);
        })
    };

    return (
        <Card className="mt-4">
            <div className="card-header h5 d-flex justify-content-between mb-1">
                <span>Temporary Disabled Alarms</span>
                <Button
                icon={<ReloadOutlined />}
                onClick={() => temporaryDisabledAlarm.refetch()}
                loading={temporaryDisabledAlarm.isFetching}
            >
                Refresh
            </Button></div>


            {temporaryDisabledAlarm.isFetching && <Loading tip="Loading alarms..." />}
            <Table
                dataSource={alarmsData || []}
                loading={temporaryDisabledAlarm.isFetching}
                pagination={false}
                scroll={{ x: 500 }}
                rowKey="id"
                className={styles["custom-table"]}
            >
                <Table.Column
                    key="alarm_name"
                    title="Alarm Name"
                    align="center"
                    dataIndex=" item.alarm.uniqueName"
                    render={(_, item: any) =>
                        item?.alarm?.uniqueName || 'N/A'
                    }
                />
                <Table.Column
                    key="closedAt"
                    title="closed At"
                    dataIndex="closedAt"
                    align="center"
                    render={(_, item) => UtilDateHelper.shortDataTimeHandler(item?.closedAt)}
                />
                <Table.Column
                    key="closedByUser"
                    title="closed By"
                    dataIndex="closedByUser"
                    render={(_, item) => item?.closedByUser?.name || 'N/A'}
                />

                {
                    RoutePermission([UserPermissions.TOWER_UPDATE]) && <Table.Column
                        key="action"
                        title="Action"
                        dataIndex="action"
                        width={100}
                        render={(_, item) =>
                            <Button onClick={() => onChangeClearTemporaryCloser(item.id)} className="btn btn-danger ">
                                Enable
                            </Button>
                        }
                    />
                }

            </Table>

        </Card>
    )
}