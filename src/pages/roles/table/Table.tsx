import { Table, Flex, Badge } from "antd";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import RoleTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import TableActions from "@/components/table-actions/TableActions";
import * as Hooks from "@/hooks";
import * as rolesApi from "../apis";
import { message } from "antd"

export default function TenantsTable() {
  const queryClient = useQueryClient();
  const currentSearch = Hooks.useSearch();

  const deleteTenant = useMutation({
    mutationFn: rolesApi.deleteRole,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PRIVATE_ROUTERS.ROLES_SCREEN.title],
      });
    },
    onError: (err: any) => {
      message.error(err?.response?.data?.error?.message);
    }
  });

  const roles: Hooks.QueryResult = useQuery({
    queryKey: [PRIVATE_ROUTERS.ROLES_SCREEN.title, currentSearch],
    queryFn: ({ queryKey }) => rolesApi.getRoles(queryKey[1]),
  });

  const { data: rolesData, meta: rolesMeta } = Hooks.useData(roles);

  return (
    <div className="card">
      <div className="card-body">
        <TableTopContent
          title="Roles Table"
          createTitle="Create Role"
          createPath={PRIVATE_ROUTERS.ROLES_CREATE_SCREEN.path}
        />

        <RoleTable
          dataSource={rolesData ?? []}
          loading={roles.isLoading}
          showSizeChanger
          meta={rolesMeta}
          scroll={1600}
        >
          <Table.Column
            key="name"
            title="Name"
            dataIndex="name"
            align="center"
            sorter
            width={200}
          />
          <Table.Column
            key="description"
            title="Descriptions"
            dataIndex="description"
            width={300}
            align="center"
          />

          <Table.Column
            key="actions"
            title="Actions"
            dataIndex="actions"
            align="center"
            width={600}
            render={(_, item: any) => (
              <Flex gap="small" justify="center" wrap >
                {item?.actions && item?.actions.length > 0 ? (
                  item?.actions?.map((item: any) => (
                    <Badge
                      style={{ backgroundColor: "#67a8e4" }}
                      count={item}
                    />
                  ))
                ) : (
                  <Badge style={{ backgroundColor: "#67a8e4" }} count={"All"} />
                )}
              </Flex>
            )}
          />

          <Table.Column
            key="companyScopes"
            title="Company Scopes"
            dataIndex="companyScopes"
            align="center"
            render={(_, item: any) => (
              <Flex gap="small" justify="center" wrap>
                {item?.companyScopes && item?.companyScopes.length > 0 ? (
                  item?.companyScopes?.map((item: any) => (
                    <Badge
                      style={{ backgroundColor: "#67a8e4" }}
                      count={item.company?.name}
                    />
                  ))
                ) : (
                  <Badge style={{ backgroundColor: "#67a8e4" }} count={"All"} />
                )}
              </Flex>
            )}
          />

          <Table.Column
            key="actions"
            title="Actions"
            fixed="right"
            width={80}
            align="center"
            render={(_, role: any) => (
              <TableActions
                editPath={`/roles/${role.id}`}
                title="role"
                onDelete={() => {
                  deleteTenant.mutate(role.id);
                }}
              />
            )}
          />
        </RoleTable>
      </div>
    </div>
  );
}
