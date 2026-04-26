import PageFilters from "@/components/page-filter/PageFilter";
import OfflineHistoryTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import * as Hooks from "@/hooks";
import { PRIVATE_ROUTERS } from "@/routers/private";
import { UtilDateHelper } from "@/utils";
import { useQuery } from "@tanstack/react-query";
import { Table } from "antd";
import qs from "query-string";
import { useLocation } from "react-router-dom";
import { getOfflineHistories } from "../apis";
import {
    DefaultColumns,
    Columns as HistoryTableColumns,
    TableColumns,
} from "../constant";
import * as offlineHistoriesType from "../type";

export default function OfflineHistoriesTable() {
    const location = useLocation();
    const Columns = Hooks.useFilterColumn(DefaultColumns);

    // Parse URL search parameters for filtering
    const searchParams = qs.parse(location.search);

    const offlineHistories: Hooks.QueryResult = useQuery({
        queryKey: [
            `${PRIVATE_ROUTERS.OFFLINE_HISTORIES_SCREEN.title}`,
            searchParams, // Include search params in query key
        ],
        queryFn: () => getOfflineHistories(searchParams), // Pass search params to API
    });
    const { data: offlineHistoriesData, meta: offlineHistoriesMeta } = Hooks.useData(offlineHistories);
    return (
        <div className="card">
            <div className="card-body">
                <TableTopContent
                    title="Offline Histories Table"
                    hideCreateButton={false}
                    createTitle={""}
                    createPath={""}
                />

                <PageFilters
                    company
                    start_at
                    end_at
                    tower
                    showTime={false}
                    span={6}
                    columns={TableColumns}
                    defaultColumns={DefaultColumns}
                />
                <OfflineHistoryTable
                    dataSource={offlineHistoriesData ?? []}
                    loading={offlineHistories.isLoading}
                    showSizeChanger
                    meta={offlineHistoriesMeta}
                >
                    {Columns.includes(HistoryTableColumns.companyName) && (
                        <Table.Column<offlineHistoriesType.OfflineHistoriesType>
                            key="companyName"
                            title={HistoryTableColumns.companyName}
                            dataIndex="company.name"
                            render={(_, item) => item?.company?.name}
                            align="center"
                        />
                    )}


                    {Columns.includes(HistoryTableColumns.chipId) && (
                        <Table.Column<offlineHistoriesType.OfflineHistoriesType>
                            key="chipId"
                            title={HistoryTableColumns.chipId}
                            dataIndex="tower.chipId"
                            render={(_, item) => item?.tower?.chipId}
                            align="center"
                        />
                    )}

                    {Columns.includes(HistoryTableColumns.mnoSiteId) && (
                        <Table.Column<offlineHistoriesType.OfflineHistoriesType>
                            key="mnoSiteId"
                            title={HistoryTableColumns.mnoSiteId}
                            dataIndex="tower.mnoSiteId"
                            render={(_, item) => item?.tower?.mnoSiteId}
                            align="center"
                        />
                    )}

                    {Columns.includes(HistoryTableColumns.offlineAt) && (
                        <Table.Column<offlineHistoriesType.OfflineHistoriesType>
                            key="offlineAt"
                            title={HistoryTableColumns.offlineAt}
                            dataIndex="offlineAt"
                            align="center"
                            render={(_, item: any) =>
                                UtilDateHelper.shortDataTimeHandler(item?.offlineAt)
                            }
                        />

                    )}

                    {Columns.includes(HistoryTableColumns.onlineAt) && (
                        <Table.Column<offlineHistoriesType.OfflineHistoriesType>
                            key="onlineAt"
                            title={HistoryTableColumns.onlineAt}
                            dataIndex="onlineAt"
                            align="center"
                            render={(_, item: any) =>
                                UtilDateHelper.shortDataTimeHandler(item?.onlineAt)
                            }
                        />
                    )}

                    {Columns.includes(HistoryTableColumns.duration) && (
                        <Table.Column<offlineHistoriesType.OfflineHistoriesType>
                            key="duration"
                            title={HistoryTableColumns.duration}
                            dataIndex="duration"
                            align="center"
                        />
                    )}
                    {Columns.includes(HistoryTableColumns.reason) && (
                        <Table.Column<offlineHistoriesType.OfflineHistoriesType>
                            key="reason"
                            title={HistoryTableColumns.reason}
                            dataIndex="reason"
                            align="center"
                            render={(_, item: any) =>
                                item?.reason?.substring(0, 30) + "..." || "N/A"
                            }
                        />
                    )}

                    {Columns.includes(HistoryTableColumns.regionTitle) && (
                        <Table.Column<offlineHistoriesType.OfflineHistoriesType>
                            key="regionTitle"
                            title={HistoryTableColumns.regionTitle}
                            dataIndex="company.region.title"
                            align="center"
                            render={(_, item: any) =>
                                item?.tower?.region?.title || "N/A"
                            }
                        />
                    )}
                    {Columns.includes(HistoryTableColumns.zoneTitle) && (
                        <Table.Column<offlineHistoriesType.OfflineHistoriesType>
                            key="zoneTitle"
                            title={HistoryTableColumns.zoneTitle}
                            dataIndex="company.zone.title"
                            align="center"
                            render={(_, item: any) =>
                                item?.tower?.zone?.title || "N/A"
                            }
                        />
                    )}
                    {Columns.includes(HistoryTableColumns.ftbSiteId) && (
                        <Table.Column<offlineHistoriesType.OfflineHistoriesType>
                            key="ftbSiteId"
                            title={HistoryTableColumns.ftbSiteId}
                            dataIndex="tower.ftbSiteId"
                            align="center"
                            render={(_, item: any) =>
                                item?.tower?.ftbSiteId || "N/A"
                            }
                        />
                    )}
                </OfflineHistoryTable>

            </div>

        </div>
    )
}