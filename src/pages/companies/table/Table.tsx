import { Table } from "antd";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";
import CompanyTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import TableActions from "@/components/table-actions/TableActions";
import * as Hooks from "@/hooks";
import * as companiesApi from "../apis";
import * as companiesType from "../type";
import { Button } from "antd";
import { ENV } from "@/api/config";
import { useState } from "react";
import { RoutePermission } from "@/routers/private/PrivateRouteRender";
import { UserActions } from "@/identity/scopes";
import PageFilters from "@/components/page-filter/PageFilter";

export default function CompaniesTable() {
  const queryClient = useQueryClient();
  const currentSearch = Hooks.useSearch();
  const [loading, setLoading] = useState(false);
  const [companyId, setCompanyId] = useState(0);

  const deleteCompany = useMutation({
    mutationFn: companiesApi.deleteCompany,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PRIVATE_ROUTERS.COMPANIES_SCREEN.title],
      });
    },
  });

  const goToCompanyDashboard = useMutation({
    mutationFn: companiesApi.goToCompanyDashboard,
    onSuccess: (response: any) => {
      const accessToken = response.data?.data?.accessToken;
      const refreshToken = response.data?.data?.refreshToken;
      setTimeout(() => {
        setLoading(false);
        const URL = `${ENV.COMPANY_DOMAIN}?accessToken=${accessToken}&refreshToken=${refreshToken}`;
        window.open(URL, "_blank");
      }, 100);
    },
  });

  const companies: Hooks.QueryResult = useQuery({
    queryKey: [PRIVATE_ROUTERS.COMPANIES_SCREEN.title, currentSearch],
    queryFn: ({ queryKey }) => companiesApi.getCompanies(queryKey[1]),
  });

  const { data: companiesData, meta: companiesMeta } = Hooks.useData(companies);

  const goCompanyDashboard = (id: number) => {
    setLoading(true);
    setCompanyId(id);
    goToCompanyDashboard.mutate({ companyId: id });
  };

  return (
    <div className="card">
      <div className="card-body">
        <TableTopContent
          title="Zones Table"
          hideCreateButton={!RoutePermission([UserActions.COMPANY_CREATE])}
          createTitle={"Create Zone"}
          createPath={PRIVATE_ROUTERS.COMPANIES_CREATE_SCREEN.path}
        />

        <PageFilters status />

        <CompanyTable
          dataSource={companiesData ?? []}
          loading={companies.isLoading}
          showSizeChanger
          meta={companiesMeta}
          scroll={1400}
        >
          <Table.Column<companiesType.CompaniesType>
            key="name"
            title="Name"
            dataIndex="name"
            align="center"
            sorter
          />
          <Table.Column<companiesType.CompaniesType>
            key="address"
            title="Address"
            dataIndex="address"
            align="center"
          />
          <Table.Column<companiesType.CompaniesType>
            key="country"
            title="Country"
            dataIndex="country.name"
            render={(_, company) => company?.country?.name}
            width={200}
            align="center"
          />
          <Table.Column<companiesType.CompaniesType>
            key="tenant"
            title="Tenant"
            dataIndex="tenant"
            align="center"
            render={(_, company: any) =>
              company?.tenants.length > 0
                ? company?.tenants
                    .map((item: any) => item.tenant?.name)
                    .join(", ")
                : "---"
            }
          />

          <Table.Column
            key="OwnerName"
            title="Owner Name"
            dataIndex="ownerInfo.name"
            render={(_, company) =>
              company?.ownerInfo?.name ? company?.ownerInfo?.name : "---"
            }
            width={200}
            align="center"
          />

          <Table.Column
            key="OwnerEmail"
            title="Owner Email"
            dataIndex="ownerInfo.email"
            render={(_, company) =>
              company?.ownerInfo?.email ? company?.ownerInfo?.email : "---"
            }
            align="center"
          />

          <Table.Column
            key="status"
            title="Active Status"
            width={150}
            dataIndex="status"
            align="center"
            render={(_, item: any) => (item?.isActive ? "Active" : "In Active")}
          />

          {RoutePermission([UserActions.COMPANY_DASHBOARD_ACCESS]) && (
            <Table.Column<companiesType.CompaniesType>
              key="dashboard"
              title="Go Zone Dashboard"
              dataIndex="tenant"
              align="center"
              render={(_, company: any) => (
                <Button
                  type="link"
                  loading={companyId === company.id && loading}
                  onClick={() => goCompanyDashboard(company.id)}
                >
                  Click Here
                </Button>
              )}
            />
          )}

          {RoutePermission([UserActions.COMPANY_CREATE]) && (
            <Table.Column<companiesType.CompaniesType>
              key="actions"
              title="Actions"
              dataIndex="zoneId"
              fixed="right"
              align="center"
              width={80}
              render={(_, company) => (
                <>
                  <TableActions
                    editPath={`/companies/${company.id}`}
                    title="zone"
                    isDeleteBtnShow={false}
                    onDelete={() => {
                      deleteCompany.mutate(company.id);
                    }}
                  />
                </>
              )}
            />
          )}
        </CompanyTable>
      </div>
    </div>
  );
}
