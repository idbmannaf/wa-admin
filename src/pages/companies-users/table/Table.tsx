import { Table } from "antd";
import { useQuery } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import AdminUserTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import * as Hooks from "@/hooks";
import { getCompanyMembersInfo } from "@/pages/dashboard/apis";
import PageFilters from "@/components/page-filter/PageFilter";

export default function CompaniesUsersTable() {
  const currentSearch = Hooks.useSearch();

  const companiesUsers: Hooks.QueryResult = useQuery({
    queryKey: [PRIVATE_ROUTERS.COMPANIES_USERS_SCREEN.title, currentSearch],
    queryFn: ({ queryKey }) => getCompanyMembersInfo(queryKey[1]),
  });

  const { data: companiesUsersData, meta: companiesUsersDataMeta } =
    Hooks.useData(companiesUsers);

  return (
    <div className="card">
      <div className="card-body">
        <TableTopContent title="Companies Users Table" createTitle="" />

        <PageFilters status />

        <AdminUserTable
          dataSource={companiesUsersData ?? []}
          loading={companiesUsers.isLoading}
          showSizeChanger
          meta={{ count: companiesUsersDataMeta?.memberCount ?? 0 }}
          scroll={1100}
        >
          <Table.Column
            key="name"
            title="Name"
            dataIndex="name"
            render={(_, item: any) => item?.user?.name}
          />
          <Table.Column
            key="email"
            title="Email"
            dataIndex="email"
            render={(_, item: any) => item?.user?.email}
          />
          <Table.Column
            key="username"
            title="User Name"
            dataIndex="username"
            render={(_, item: any) => item?.user?.username}
          />
          <Table.Column
            key="status"
            title="Account Disabled"
            width={150}
            align="center"
            dataIndex="status"
            sorter
            render={(_, item: any) => (item?.isAccountDisabled ? "Yes" : "No")}
          />
        </AdminUserTable>
      </div>
    </div>
  );
}
