import { useQuery } from "@tanstack/react-query";
import MiniStat from "../mini-stat/MiniStat";
import { Link } from "react-router-dom";
import { PRIVATE_ROUTERS } from "@/routers/private";
import { Card, Skeleton } from "antd";
import { getAdminUsers } from "@/pages/admin-users/apis";
import * as Hooks from "@/hooks";

export default function SystemUsers() {
  const currentSearch = Hooks.useSearch();

  const adminUsers: Hooks.QueryResult = useQuery({
    queryKey: [PRIVATE_ROUTERS.ADMIN_USERS_SCREEN.title, currentSearch],
    queryFn: ({ queryKey }) => getAdminUsers(queryKey[1]),
    refetchInterval: 60000,
  });

  const { meta: adminUsersDataMeta } = Hooks.useData(adminUsers);

  return (
    <Card title="System Users">
      <div className="row">
        <div className="col-md-6 col-xl-6">
          {adminUsers.isFetching ? (
            <Skeleton.Input active style={{ height: 90, width: 260 }} />
          ) : (
            <Link
              className="colorBlack"
              to={`${PRIVATE_ROUTERS.ADMIN_USERS_SCREEN.path}`}
            >
              <MiniStat
                title="Total System Users"
                count={adminUsersDataMeta?.count ?? 0}
              >
                <span className="mini-stat-icon bg-success me-0 float-end">
                  <i className=" fas fa-user-cog"></i>
                </span>
              </MiniStat>
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
}
