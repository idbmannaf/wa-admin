import { Select, Table, Tag, Tooltip } from "antd";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import SortableTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import TableActions from "@/components/table-actions/TableActions";
import * as Hooks from "@/hooks";
import * as uidsApi from "../apis";
import * as uidsType from "../type";
import { RoutePermission } from "@/routers/private/PrivateRouteRender";
import { UserActions } from "@/identity/scopes";
import PageFilters from "@/components/page-filter/PageFilter";

const uidStatusOptions: { label: string; value: uidsType.UidStatusType }[] = [
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Blocked", value: "blocked" },
  { label: "Expired", value: "expired" },
  { label: "Lost", value: "lost" },
];

export default function UidsTable() {
  const queryClient = useQueryClient();
  const currentSearch = Hooks.useSearch();

  const deleteUid = useMutation({
    mutationFn: uidsApi.deleteUid,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PRIVATE_ROUTERS.UIDS_SCREEN.title],
      });
    },
  });

  const updateUidStatus = useMutation({
    mutationFn: uidsApi.updateUidStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PRIVATE_ROUTERS.UIDS_SCREEN.title],
      });
    },
  });

  const uids: Hooks.QueryResult = useQuery({
    queryKey: [PRIVATE_ROUTERS.UIDS_SCREEN.title, currentSearch],
    queryFn: ({ queryKey }) => uidsApi.getUids(queryKey[1]),
  });

  const { data: uidsData, meta: uidsMeta } = Hooks.useData(uids);

  return (
    <div className="card">
      <div className="card-body">
        <TableTopContent
          title="UIDs Table"
          hideCreateButton={!RoutePermission([UserActions.UID_CREATE])}
          createTitle={"Create Uid"}
          createPath={PRIVATE_ROUTERS.UIDS_CREATE_SCREEN.path}
        />

        <PageFilters status />

        <SortableTable
          dataSource={uidsData ?? []}
          loading={uids.isLoading}
          showSizeChanger
          meta={uidsMeta}
          scroll={1400}
        >
          <Table.Column<uidsType.UidsType>
            key="uid"
            title="UID"
            dataIndex="uid"
            align="center"
            sorter
          />
          <Table.Column<uidsType.UidsType>
            key="cardHolderName"
            title="Card Holder Name"
            dataIndex="cardHolderName"
            align="center"
          />
          <Table.Column<uidsType.UidsType>
            key="cardHolderNid"
            title="NID"
            dataIndex="cardHolderNid"
            render={(_, uid) => uid?.cardHolderNid || "---"}
            align="center"
          />
          <Table.Column<uidsType.UidsType>
            key="cardHolderMobile"
            title="Mobile"
            dataIndex="cardHolderMobile"
            render={(_, uid) => uid?.cardHolderMobile || "---"}
            align="center"
          />
          <Table.Column<uidsType.UidsType>
            key="cardHolderEmail"
            title="Email"
            dataIndex="cardHolderEmail"
            render={(_, uid) => uid?.cardHolderEmail || "---"}
            align="center"
          />
          <Table.Column<uidsType.UidsType>
            key="status"
            title="Status"
            width={150}
            dataIndex="status"
            align="center"
            render={(_, uid) => {
              const status = uid?.status || "inactive";
              const color =
                status === "active"
                  ? "green"
                  : status === "blocked"
                  ? "red"
                  : status === "lost"
                  ? "volcano"
                  : status === "expired"
                  ? "gold"
                  : "default";
              return <Tag color={color}>{status.toUpperCase()}</Tag>;
            }}
          />

          {RoutePermission([UserActions.UID_CREATE]) && (
            <Table.Column<uidsType.UidsType>
              key="statusAction"
              title="Change Status"
              align="center"
              width={180}
              render={(_, uid) => (
                <Select
                  size="small"
                  value={uid?.status || "inactive"}
                  style={{ width: "100%" }}
                  options={uidStatusOptions}
                  onChange={(status) =>
                    updateUidStatus.mutate({ id: uid.id, status })
                  }
                />
              )}
            />
          )}

          {RoutePermission([UserActions.UID_CREATE]) && (
            <Table.Column<uidsType.UidsType>
              key="actions"
              title="Actions"
              dataIndex="id"
              fixed="right"
              align="center"
              width={80}
              render={(_, uid) => (
                <>
                <Tooltip title="Details">
                    <a
                      className="me-1 text-muted cursor-pointer"
                      href={`/uids/view/${uid.id}`}
                    >
                      <i className="typcn typcn-eye-outline font-size-22"></i>
                    </a>
                  </Tooltip>
                  <TableActions
                    editPath={`/uids/${uid.id}`}
                    // detailPath={`/uids/view/${uid.id}`}
                    title="uid"
                    onDelete={() => {
                      deleteUid.mutate(uid.id);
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
