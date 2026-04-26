import { Table, Badge, Flex, Switch, notification } from "antd";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import AdminUserTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import * as Hooks from "@/hooks";
import * as adminUsersApi from "../apis";
import * as adminUsersType from "../type";
import { UtilDateHelper } from "@/utils";
import TableActions from "@/components/table-actions/TableActions";
import { getTokens, getRolesPermissions } from "@/identity/helpers";
import { jwtDecode } from "jwt-decode";
import { JwtPayload } from "@/identity/type";
import PageFilters from "@/components/page-filter/PageFilter";

export default function AdminUsersTable() {
  const [api, contextHolder] = notification.useNotification();
  const queryClient = useQueryClient();
  const { user } = getTokens();
  const { roles } = getRolesPermissions();

  const { accessToken } = getTokens();
  const decoded: JwtPayload = jwtDecode(accessToken);

  const currentSearch = Hooks.useSearch();

  const adminUsers: Hooks.QueryResult = useQuery({
    queryKey: [PRIVATE_ROUTERS.ADMIN_USERS_SCREEN.title, currentSearch],
    queryFn: ({ queryKey }) => adminUsersApi.getAdminUsers(queryKey[1]),
  });

  const { data: adminUsersData, meta: adminUsersDataMeta } =
    Hooks.useData(adminUsers);

  const deactivateMember = useMutation({
    mutationFn: adminUsersApi.deactiveAdminUser,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PRIVATE_ROUTERS.ADMIN_USERS_SCREEN.title],
      });
    },
    onError: (error: any) => {
      api.error({
        message: "Error",
        description: `${error?.response?.data?.error}`,
      });
    },
  });

  return (
    <div className="card">
      <div className="card-body">
        {contextHolder}
        <TableTopContent
          title="Admin Users Table"
          createTitle="Create Admin User"
          createPath={PRIVATE_ROUTERS.ADMIN_USERS_CREATE_SCREEN.path}
        />

        <PageFilters status />

        <AdminUserTable
          dataSource={adminUsersData ?? []}
          loading={adminUsers.isFetching || deactivateMember.isPending}
          showSizeChanger
          meta={adminUsersDataMeta}
          scroll={1800}
        >
          <Table.Column<adminUsersType.AdminUsersType>
            key="name"
            title="Name"
            dataIndex="name"
            align="center"
            width={250}
            render={(_, item: any) => item?.user?.name}
          />
          <Table.Column<adminUsersType.AdminUsersType>
            key="email"
            title="Email"
            dataIndex="email"
            align="center"
            render={(_, item: any) => item?.user?.email}
          />
          <Table.Column
            key="user_roles"
            title="User Roles"
            dataIndex="user_roles"
            align="center"
            width={200}
            render={(_, item: any) => item?.user?.roles?.join()}
          />
          <Table.Column
            key="admin_roles"
            title="Admin Roles"
            dataIndex="admin_roles"
            align="center"
            render={(_, item: any) => (
              <Flex gap="small" wrap justify="center">
                {item?.adminRoles?.map((role: any) => (
                  <Badge
                    style={{ backgroundColor: "#67a8e4" }}
                    className="mr-2"
                    count={role.name}
                  />
                ))}
              </Flex>
            )}
          />

          <Table.Column
            key="createdAt"
            title="Created At"
            dataIndex="createdAt"
            align="center"
            width={280}
            render={(_, item: any) =>
              !!item?.createdAt
                ? UtilDateHelper.fullDataTimeHandler(item?.createdAt)
                : "---"
            }
          />

          <Table.Column
            key="updatedAt"
            title="Updated At"
            dataIndex="updatedAt"
            align="center"
            width={280}
            render={(_, item: any) =>
              !!item?.updatedAt
                ? UtilDateHelper.fullDataTimeHandler(item?.updatedAt)
                : "---"
            }
          />

          <Table.Column<adminUsersType.AdminUsersType>
            key="status"
            title="Account Disabled"
            width={200}
            align="center"
            dataIndex="status"
            render={(_, item: any) =>
              item?.user?.isAccountDisabled ? "Yes" : "No"
            }
          />

          <Table.Column
            key="isActive"
            title="User Status"
            dataIndex="isActive"
            sorter
            width={150}
            align="center"
            render={(isActive, item: any) => (
              <Switch
                checkedChildren="Active"
                unCheckedChildren="InActive"
                value={isActive}
                disabled={
                  decoded.username.toLowerCase() ===
                  item?.user?.email.toLowerCase()
                }
                defaultChecked={false}
                onChange={() => {
                  {
                    deactivateMember.mutate({
                      id: item?.id,
                      isActive: !isActive,
                    });
                  }
                }}
              />
            )}
          />

          <Table.Column
            key="actions"
            title="Actions"
            fixed="right"
            align="center"
            width={80}
            render={(_, item: any) =>
              roles.includes("SUPER_ADMIN") || user.id !== item?.user?.id ? (
                <TableActions
                  editPath={`/admin-users/${item.id}`}
                  title="Admin User"
                />
              ) : null
            }
          />
        </AdminUserTable>
      </div>
    </div>
  );
}
