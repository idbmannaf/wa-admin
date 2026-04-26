import { QueryResult, useData } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import { Button, Card, message, Space, Switch, Table } from "antd";
import { useParams } from "react-router-dom";
import { baseAlarmList, getDisabledAlarmsForSpecificTower } from "../../apis";
import * as towerApi from "../../apis"
import { useMemo, useState } from "react";
import { ReloadOutlined } from "@ant-design/icons";
import styles from "./ActiveAlarmsTable.module.scss";
type DisabledAlarm = {
    alarmId: string | number;
    reason?: string | null;
    // add fields you use
};

export default function PermanentDisableAlarm() {
    const { id: towerId } = useParams<{ id?: string }>();
    const [loadingAlarms, setLoadingAlarms] = useState<Set<string>>(new Set());
    const id = Number(towerId);

    const baseAlarms: QueryResult = useQuery({
        queryKey: [`base-alarms`, id],
        queryFn: baseAlarmList,
    });
    const { data: baseAlarmData } = useData(baseAlarms);

    const getDisabledAlarms: QueryResult = useQuery({
        queryKey: [`disabled-alarms`, id],
        queryFn: ({ queryKey }) => getDisabledAlarmsForSpecificTower(queryKey[1]),
        enabled: !isNaN(Number(id)),
        refetchInterval: 12000
    });

    const { data: disabledAlarms } = useData(getDisabledAlarms)
    const disabledIds = useMemo(
        () => new Set(disabledAlarms?.map((alarm: DisabledAlarm) => alarm.alarmId) ?? []),
        [disabledAlarms]
    );


    const onToggle = (alarmId: string, isActive: boolean, alarm_name: string) => {
        setLoadingAlarms((prev) => new Set(prev).add(alarmId));
        towerApi.enableDisableAlarmState({ alarmId, towerId: id, isActive })
            .then(() => {
                message.success(`Alarm ${alarm_name} ${isActive ? "Disabled" : "Enabled"} Successful `)
                getDisabledAlarms.refetch()
            }).catch(error => {
                message.error('Error:', error.message)
            }).finally(() =>
                setLoadingAlarms((prev) => {
                    const next = new Set(prev);
                    next.delete(alarmId);
                    return next;
                }))
    }
    return (
        <Card className="mb-4">
            <div className="card-header h5 d-flex justify-content-between mb-1">
                <span>
                    Alarms List
                </span>
                <Button
                    icon={<ReloadOutlined />}
                    onClick={() => getDisabledAlarms.refetch()}
                    loading={getDisabledAlarms.isFetching}
                >
                    Refresh
                </Button>
            </div>

            <Table
                dataSource={baseAlarmData || []}
                loading={baseAlarms.isFetching}
                pagination={false}
                scroll={{ x: 500 }}
                rowKey="id"
                className={styles["custom-table"]}
            >
                <Table.Column
                    key="alarm_name"
                    title="Alarm Name"
                    dataIndex="name"
                />
                <Table.Column
                    key="type"
                    title="Source"
                    dataIndex="type"
                />
                <Table.Column
                    key="severityType"
                    title="Severity"
                    dataIndex="severityType"
                />
                <Table.Column
                    key="action"
                    title="Action"
                    render={(_, item) => (
                        <Space dir="vertical">
                            <Switch
                                checkedChildren="Enabled"
                                unCheckedChildren="Disabled"
                                onChange={(checked) => onToggle(item.id, !checked, item.name)}
                                checked={!disabledIds?.has(item.id)}
                                disabled={loadingAlarms.has(item.id)}
                            />
                        </Space>
                    )}
                />

            </Table>
        </Card>

    )

}