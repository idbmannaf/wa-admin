import PageFormat from "@/components/page-format/PageFormat";
import { UserActions } from "@/identity/scopes";
import { RoutePermission } from "@/routers/private/PrivateRouteRender";
import { Card } from "antd";
import AlarmsCount from "./alarm/AlarmCount";
import Companies from "./companies/CompaniesCount";
import SystemUsers from "./system-users/SystemUsers";
import TowerCount from "./tower/TowerCount";

export default function DashboardPage() {

  if (!RoutePermission([UserActions.TOWER_CREATE, UserActions.COMPANY_CREATE, UserActions.ADMIN_MEMBER_MANAGE])) {
    return (

      <PageFormat title="Admin Dashboard | Water ATM" description="Dashboard Page">
        <Card className="mt-18">
          <div className="row">
            <div className="col-md-12 col-xl-12 text-center">
              <h1>You Have No Permission to View Contents</h1>
            </div>
          </div>
        </Card>
      </PageFormat>
    );
  }

  return (
    <PageFormat title="Admin Dashboard | iThink RMS" description="Dashboard Page">
      {RoutePermission([UserActions.TOWER_CREATE]) && (
        <div className="row">
          <div className="col-md-6 col-xl-6">
            <TowerCount />
          </div>
          <div className="col-md-6 col-xl-6">
            <AlarmsCount />
          </div>
        </div>
      )}

      <div className="row mt-12">
        {RoutePermission([UserActions.COMPANY_CREATE]) && (
          <div className="col-md-6 col-xl-6">
            <Companies />
          </div>
        )}
        {RoutePermission([UserActions.ADMIN_MEMBER_MANAGE]) && (
          <div className="col-md-6 col-xl-6">
            <SystemUsers />
          </div>
        )}
      </div>
    </PageFormat>
  );
}
