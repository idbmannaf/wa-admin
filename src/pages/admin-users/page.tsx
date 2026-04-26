import { Tabs } from "antd";
import type { TabsProps } from "antd";
// import { PRIVATE_ROUTERS } from "@/routers/private";
// import { useNavigate } from "react-router-dom";
import PageFormat from "@/components/page-format/PageFormat";
import MemberList from "./table/Table";
import InvitationList from "./table/Invitation";
import TenantsDrawer from "./drawer/Drawer";

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "List of Admin Users",
    children: <MemberList />,
  },
  {
    key: "2",
    label: "List of Invitation",
    children: <InvitationList />,
  },
];

export default function ListTabs() {
  // const navigate = useNavigate();

  return (
    <PageFormat title="Member | Sarbs" description="Member Page">
      <div className="card">
        <div className="card-body">
          <Tabs
            defaultActiveKey="1"
            items={items}
            // tabBarExtraContent={
            //   <Button
            //     type="primary"
            //     className="btn btn-primary waves-effect waves-light"
            //     onClick={() => navigate(PRIVATE_ROUTERS.USER_INVITATION_SCREEN.path)}
            //   >
            //     Send Invitation
            //   </Button>
            // }
          />
          <TenantsDrawer />
        </div>
      </div>
    </PageFormat>
  );
}
