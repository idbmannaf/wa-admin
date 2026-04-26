import { Table } from "antd";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import TenantTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import TableActions from "@/components/table-actions/TableActions";
import * as Hooks from "@/hooks";
import * as adminUsersApi from "../apis";

export default function InvitationTable() {
  const queryClient = useQueryClient();
  const currentSearch = Hooks.useSearch();

  const deleteTenant = useMutation({
    mutationFn: adminUsersApi.deleteAdminInvitation,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-invitations"],
      });
    },
  });

  const tenants: Hooks.QueryResult = useQuery({
    queryKey: ["admin-invitations", currentSearch],
    queryFn: ({ queryKey }) => adminUsersApi.getAdminInvitation(queryKey[1]),
  });

  const { data: tenantsData, meta: tenantsMeta } = Hooks.useData(tenants);

  return (
    <div className="card">
      <div className="card-body">
        <TableTopContent title="Invitation Users List Table" />

        <TenantTable
          dataSource={tenantsData ?? []}
          loading={tenants.isFetching || deleteTenant.isPending}
          showSizeChanger
          meta={tenantsMeta}
          scroll={1050}
        >
          <Table.Column key="name" title="Name" dataIndex="name" />
          <Table.Column key="email" title="Email" dataIndex="email" />
          <Table.Column
            key="status"
            title="Active"
            width={80}
            dataIndex="status"
            render={(_, item) => (item?.isActive ? "Yes" : "No")}
            align="center"
          />

          
          <Table.Column
            key="actions"
            title="Actions"
            fixed="right"
            align="center"
            width={80}
            render={(_, tenant) => (
              <TableActions
                title=""
                onDelete={() => {
                  deleteTenant.mutate(tenant.id);
                }}
              />
            )}
          />
        </TenantTable>
      </div>
    </div>
  );
}
