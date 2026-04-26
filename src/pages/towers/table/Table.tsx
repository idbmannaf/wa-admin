import { Table } from "antd";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import TowerTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import TableActions from "@/components/table-actions/TableActions";
import * as Hooks from "@/hooks";
import PageFilters from "@/components/page-filter/PageFilter";
import * as towersApi from "../apis";
import * as towersType from "../type";
import {
  TableColumns,
  DefaultColumns,
  Columns as TowerTableColumns,
} from "../constant";
import { RoutePermission } from "@/routers/private/PrivateRouteRender";
import { UserActions } from "@/identity/scopes";
import { getTokens } from "@/identity/helpers";

export default function TowersTable() {
  const queryClient = useQueryClient();
  const currentSearch = Hooks.useSearch();
  const Columns = Hooks.useFilterColumn(DefaultColumns);
  const { isOwner } = getTokens()

  const deleteTower = useMutation({
    mutationFn: towersApi.deleteTower,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PRIVATE_ROUTERS.TOWERS_SCREEN.title],
      });
    },
  });

  const towers: Hooks.QueryResult = useQuery({
    queryKey: [PRIVATE_ROUTERS.TOWERS_SCREEN.title, { ...currentSearch, withActiveAlarms: true }],
    queryFn: ({ queryKey }) => towersApi.getTowers(queryKey[1]),
  });

  const { data: towersData, meta: towersMeta } = Hooks.useData(towers);

  return (
    <div className="card">
      <div className="card-body">
        <TableTopContent
          title="Towers Table"
          hideCreateButton={!RoutePermission([UserActions.TOWER_CREATE])}
          createTitle={RoutePermission([UserActions.TOWER_CREATE]) ? "Create Tower" : ""}
          createPath={RoutePermission([UserActions.TOWER_CREATE]) ? PRIVATE_ROUTERS.TOWERS_CREATE_SCREEN.path : ''}
        />

        <PageFilters
          off_on_status
          company
          zone
          tower
          cluster
          alarm
          region
          span={6}
          columns={TableColumns}
          defaultColumns={DefaultColumns}
        />

        <TowerTable
          dataSource={towersData ?? []}
          loading={towers.isLoading}
          showSizeChanger
          meta={towersMeta}
        >
          {Columns.includes(TowerTableColumns.name) && (
            <Table.Column<towersType.TowersType>
              key="name"
              title={TowerTableColumns.name}
              dataIndex="name"
              sorter
              align="center"

            />
          )}

          {Columns.includes(TowerTableColumns.chipId) && (
            <Table.Column<towersType.TowersType>
              key="chipId"
              title={TowerTableColumns.chipId}
              dataIndex="chipId"
              align="center"

            />
          )}

          {Columns.includes(TowerTableColumns.address) && (
            <Table.Column<towersType.TowersType>
              key="address"
              title={TowerTableColumns.address}
              dataIndex="address"
              align="center"

            />
          )}

          {Columns.includes(TowerTableColumns.company) && (
            <Table.Column<towersType.TowersType>
              key="company"
              title={TowerTableColumns.company}
              dataIndex="company.name"
              render={(_, item) => item?.company?.name}
              align="center"

            />
          )}

          {Columns.includes(TowerTableColumns.region) && (
            <Table.Column<towersType.TowersType>
              key="region"
              title={TowerTableColumns.region}
              dataIndex="region.title"
              render={(_, item) => item?.region?.title}
              align="center"

            />
          )}

          {Columns.includes(TowerTableColumns.zone) && (
            <Table.Column<towersType.TowersType>
              key="zone"
              title={TowerTableColumns.zone}
              dataIndex="zone.title"
              render={(_, item) => item?.zone?.title}
              align="center"

            />
          )}

          {Columns.includes(TowerTableColumns.cluster) && (
            <Table.Column<towersType.TowersType>
              key="cluster"
              title={TowerTableColumns.cluster}
              dataIndex="cluster.title"
              render={(_, item) => item?.cluster?.title}
              align="center"

            />
          )}

          {Columns.includes(TowerTableColumns.dcVoltage) && (
            <Table.Column<towersType.TowersType>
              key="dcVoltage"
              title={TowerTableColumns.dcVoltage}
              dataIndex="dcVoltage"
              align="center"

            />
          )}

          {Columns.includes(TowerTableColumns.ftbSiteId) && (
            <Table.Column<towersType.TowersType>
              key="ftbSiteId"
              title={TowerTableColumns.ftbSiteId}
              dataIndex="ftbSiteId"
              align="center"

            />
          )}
          {Columns.includes(TowerTableColumns.llvdVoltage) && (
            <Table.Column<towersType.TowersType>
              key="llvdVoltage"
              title={TowerTableColumns.llvdVoltage}
              dataIndex="llvdVoltage"
              align="center"

            />
          )}

          {Columns.includes(TowerTableColumns.mnoSiteId) && (
            <Table.Column<towersType.TowersType>
              key="mnoSiteId"
              title={TowerTableColumns.mnoSiteId}
              dataIndex="mnoSiteId"
              align="center"

            />
          )}

          {Columns.includes(TowerTableColumns.isBms) && (
            <Table.Column<towersType.TowersType>
              key="isBms"
              title={TowerTableColumns.isBms}
              dataIndex="isBms"
              align="center"

              render={(_, item) => (item?.isBms ? "Yes" : "No")}
            />
          )}

          {Columns.includes(TowerTableColumns.isSmuLock) && (
            <Table.Column<towersType.TowersType>
              key="isSmuLock"
              title={TowerTableColumns.isSmuLock}
              dataIndex="isSmuLock"
              align="center"

              render={(_, item) => (item?.isSmuLock ? "Lock" : "UnLock")}
            />
          )}

          {Columns.includes(TowerTableColumns.simNumber) && (
            <Table.Column<towersType.TowersType>
              key="simNumber"
              align="center"

              title={TowerTableColumns.simNumber}
              dataIndex="simNumber"
            />
          )}

          {/* {Columns.includes(TowerTableColumns.alarms) && (
            <Table.Column<towersType.TowersType>
              key="alarms"
              title={TowerTableColumns.alarms}
              dataIndex="alarms"
              render={(_, item) =>
                item?.activeAlarms?.map((item) => item?.alarm?.name).join(", ")
              }
            />
          )} */}

          {RoutePermission([UserActions.TOWER_CREATE]) && (
            <Table.Column<towersType.TowersType>
              key="actions"
              title="Actions"
              fixed="right"
              align="center"
              width={120}
              render={(_, item) => (
                <TableActions
                  editPath={`/towers/${item.id}`}
                  title="tower"
                  isDeleteBtnShow={isOwner}
                  detailPath={PRIVATE_ROUTERS.TOWERS_DETAILS_SCREEN.path.replace(':id', item.id.toString()).replace(':tab', 'details')}
                  onDelete={() => {
                    deleteTower.mutate(item.id);
                  }}
                />
              )}
            />
          )}
        </TowerTable>
      </div>
    </div>
  );
}
