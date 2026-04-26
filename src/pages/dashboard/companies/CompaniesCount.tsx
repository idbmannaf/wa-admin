import { useQuery } from "@tanstack/react-query";
import { getCompanyMembersInfo } from "../apis";
import MiniStat from "../mini-stat/MiniStat";
import { Link } from "react-router-dom";
import { PRIVATE_ROUTERS } from "@/routers/private";
import { Card, Skeleton } from "antd";
export default function CompaniesUserCount() {

  const getCompanyMembersInfoResponse = useQuery({
    queryKey: ["company-members"],
    queryFn: ({ queryKey }) => getCompanyMembersInfo(queryKey[1]),
    refetchInterval: 60000,
  });

  const companyInfo = getCompanyMembersInfoResponse.data?.data?.meta;

  return (
    <Card title="Companies" >
      <div className="row">
        <div className="col-md-6 col-xl-6">
          {getCompanyMembersInfoResponse.isFetching ? (
            <Skeleton.Input active style={{ height: 90, width: 260 }} />
          ) : (
            <Link
              className="colorBlack"
              to={`${PRIVATE_ROUTERS.COMPANIES_SCREEN.path}?isActive=true`}
            >
              <MiniStat
                title={`Total Active Companies`}
                count={companyInfo?.activeCompaniesCount ?? 0}
              >
                <span className="mini-stat-icon bg-warning me-0 float-end">
                  <i className=" fas fa-house-damage"></i>
                </span>
              </MiniStat>
            </Link>
          )}
        </div>

        <div className="col-md-6 col-xl-6">
          {getCompanyMembersInfoResponse.isFetching ? (
            <Skeleton.Input active style={{ height: 90, width: 260 }} />
          ) : (
            <Link
              className="colorBlack"
              to={`${PRIVATE_ROUTERS.COMPANIES_USERS_SCREEN.path}?isActive=true`}
            >
              <MiniStat
                title={`Total Companies Users`}
                count={companyInfo?.memberCount ?? 0}
              >
                <span className="mini-stat-icon  bg-info me-0 float-end">
                  <i className="fas fa-hospital-user"></i>
                </span>
              </MiniStat>
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
}
