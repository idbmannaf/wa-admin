import PageFormat from "@/components/page-format/PageFormat";
import TenantsTable from "./table/Table";
import TenantsDrawer from "./drawer/Drawer";

export default function RolesPage() {
  return (
    <PageFormat title="Roles | Sarbs" description="Roles Page">
      <div className="row">
        <div className="col-12">
          <TenantsTable />
          <TenantsDrawer />
        </div>
      </div>
    </PageFormat>
  );
}
