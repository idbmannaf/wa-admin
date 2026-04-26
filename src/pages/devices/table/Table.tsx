import { Table } from "antd";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import SortableTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import TableActions from "@/components/table-actions/TableActions";
import * as Hooks from "@/hooks";
import * as devicesApi from "../apis";
import * as devicesType from "../type";
import { RoutePermission } from "@/routers/private/PrivateRouteRender";
import { UserActions } from "@/identity/scopes";
import PageFilters from "@/components/page-filter/PageFilter";

export default function DevicesTable() {
  const queryClient = useQueryClient();
  const currentSearch = Hooks.useSearch();

  const deleteDevice = useMutation({
    mutationFn: devicesApi.deleteDevice,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PRIVATE_ROUTERS.DEVICES_SCREEN.title],
      });
    },
  });

  const devices: Hooks.QueryResult = useQuery({
    queryKey: [PRIVATE_ROUTERS.DEVICES_SCREEN.title, currentSearch],
    queryFn: ({ queryKey }) => devicesApi.getDevices(queryKey[1]),
  });

  const { data: devicesData, meta: devicesMeta } = Hooks.useData(devices);

  return (
    <div className="card">
      <div className="card-body">
        <TableTopContent
          title="Devices Table"
          hideCreateButton={!RoutePermission([UserActions.DEVICE_CREATE])}
          createTitle={"Create Device"}
          createPath={PRIVATE_ROUTERS.DEVICES_CREATE_SCREEN.path}
        />

        <PageFilters status />

        <SortableTable
          dataSource={devicesData ?? []}
          loading={devices.isLoading}
          showSizeChanger
          meta={devicesMeta}
          scroll={1400}
        >
          <Table.Column<devicesType.DevicesType>
            key="deviceId"
            title="Device ID"
            dataIndex="deviceId"
            align="center"
            sorter
          />
          <Table.Column<devicesType.DevicesType>
            key="zone"
            title="Zone"
            dataIndex="company.name"
            render={(_, device) => device?.company?.name || "---"}
            align="center"
          />
          <Table.Column<devicesType.DevicesType>
            key="simNumber"
            title="SIM Number"
            dataIndex="simNumber"
            render={(_, device) => device?.simNumber || "---"}
            align="center"
          />
            <Table.Column<devicesType.DevicesType>
            key="calibration"
            title="Calibration"
            dataIndex="calibration"
            render={(_, device) => device?.calibration || "---"}
            align="center"
          />
          <Table.Column<devicesType.DevicesType>
            key="simExpiresAt"
            title="SIM Expires At"
            dataIndex="simExpiresAt"
            render={(_, device) =>
              device?.simExpiresAt
                ? new Date(device.simExpiresAt).toLocaleString()
                : "---"
            }
            align="center"
          />
          <Table.Column
            key="address"
            title="Address"
            dataIndex="address"
            render={(_, item: any) => item?.address || "---"}
            align="center"
          />
          <Table.Column
            key="coords"
            title="Coordinates"
            align="center"
            render={(_, item: any) =>
              item?.lat && item?.lng ? `${item.lat}, ${item.lng}` : "---"
            }
          />

          {RoutePermission([UserActions.DEVICE_CREATE]) && (
            <Table.Column<devicesType.DevicesType>
              key="actions"
              title="Actions"
              dataIndex="id"
              fixed="right"
              align="center"
              width={80}
              render={(_, device) => (
                <>
                  <TableActions
                    editPath={`/devices/${device.id}`}
                    title="device"
                    onDelete={() => {
                      deleteDevice.mutate(device.id);
                    }}
                  />
                </>
              )}
            />
          )}
        </SortableTable>
      </div>
    </div>
  );
}
