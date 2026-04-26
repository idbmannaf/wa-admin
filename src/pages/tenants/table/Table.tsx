import { message, Table } from "antd";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import TenantTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import TableActions from "@/components/table-actions/TableActions";
import * as Hooks from "@/hooks";
import * as tenantsApi from "../apis";
import * as tenantsType from "../type";

export default function TenantsTable() {
  const queryClient = useQueryClient();
  const currentSearch = Hooks.useSearch();

  const deleteTenant = useMutation({
    mutationFn: tenantsApi.deleteTenant,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PRIVATE_ROUTERS.TENANTS_SCREEN.title],
      });
    },
    onError: (err: any) => {
      message.error(err?.response?.data?.error?.message);
    }
  });

  const tenants: Hooks.QueryResult = useQuery({
    queryKey: [PRIVATE_ROUTERS.TENANTS_SCREEN.title, currentSearch],
    queryFn: ({ queryKey }) => tenantsApi.getTenants(queryKey[1]),
  });

  const { data: tenantsData, meta: tenantsMeta } = Hooks.useData(tenants);

  return (
    <div className="card">
      <div className="card-body">
        <TableTopContent
          title="Tenants Table"
          createTitle="Create Tenant"
          createPath={PRIVATE_ROUTERS.TENANTS_CREATE_SCREEN.path}
        />

        <TenantTable
          dataSource={tenantsData ?? []}
          loading={tenants.isLoading}
          showSizeChanger
          meta={tenantsMeta}
          scroll={1100}
        >
          <Table.Column<tenantsType.TenantsType>
            key="name"
            title="Name"
            dataIndex="name"
            align="center"

            sorter
          />
          <Table.Column<tenantsType.TenantsType>
            key="description"
            title="Descriptions"
            dataIndex="description"
            align="center"

          />
          <Table.Column<tenantsType.TenantsType>
            key="status"
            title="Active"
            width={80}
            dataIndex="status"
            sorter
            render={(_, item) => (item?.isActive ? "Yes" : "No")}
            align="center"
          />
          <Table.Column<tenantsType.TenantsType>
            key="actions"
            title="Actions"
            fixed="right"
            width={80}
            align="center"

            render={(_, tenant) => (
              <TableActions
                editPath={`/tenants/${tenant.id}`}
                title="tenant"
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
