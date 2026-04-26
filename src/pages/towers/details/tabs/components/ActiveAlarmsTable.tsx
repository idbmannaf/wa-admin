import { QueryResult, useData } from "@/hooks";
import { getAlarms } from "@/pages/alarms/apis";
import * as alarmsType from "@/pages/alarms/type";
import { UtilDateHelper } from "@/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Table } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import { capitalize } from "lodash";
import { useParams } from "react-router-dom";
import styles from "./ActiveAlarmsTable.module.scss";

const ActiveAlarmsTable = ()=>{
      const { id } = useParams();
     const alarms: QueryResult = useQuery({
        queryKey: [
            `${"SUMMARY_DATA"}-${id}`,
            { offset: 0, pageSize: 20, isActive: true, towerId: id },
        ],
        queryFn: ({ queryKey }) => getAlarms(queryKey[1]),
        enabled: !isNaN(Number(id)),
    });

    const {data: activeAlarms} = useData(alarms)

    const tableHeader = () => (
        <div className="d-flex justify-content-between align-items-center">
            <h4 className="mb-0">Active Alarms</h4>
            <Button
                icon={<ReloadOutlined />}
                onClick={() => alarms.refetch()}
                loading={alarms.isFetching}
            >
                Refresh
            </Button>
        </div>
    );

    return(
        <>
        <Table
            loading={alarms.isFetching}
            dataSource={activeAlarms}
            pagination={false}
            title={tableHeader}
            className={styles["custom-table"]}
        >
           <Table.Column<alarmsType.AlarmType>
            key="name"
            title="Name"
            dataIndex="name"
            render={(_, item: any) => item?.alarm?.name}
          />

          <Table.Column<alarmsType.AlarmType> 
          key="type"
          title="Type"
          align="center"
          dataIndex="type"
          render={(_,item: any)=> item?.alarm?.type}
          />

          <Table.Column<alarmsType.AlarmType>
          key="source"
          title="Source"
          dataIndex="source"
          render={(_,item: any)=> item?.alarm?.source}
          />

          <Table.Column<alarmsType.AlarmType>
          key="severityType"
          title="Severity Type"
          dataIndex="severityType"
          render={(_,item: any)=> item?.alarm?.severityType ? capitalize(item?.alarm?.severityType) : "---"}
          
          />

          <Table.Column<alarmsType.AlarmType>
          key="time_at"
          title="Start Time"
          dataIndex="time_at"
          render={(_,item: any)=> UtilDateHelper.fullDataTimeHandler(item.startedAt)}
          
          />
        </Table>
        </>
    )

}

export default ActiveAlarmsTable;