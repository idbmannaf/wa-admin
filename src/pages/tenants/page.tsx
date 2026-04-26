import PageFormat from "@/components/page-format/PageFormat";
import TenantsTable from "./table/Table";
import TenantsDrawer from "./drawer/Drawer";

export default function TenantsPage() {
  return (
    <PageFormat title="Tenants | Sarbs" description="Tenants Page">
      <div className="row">
        <div className="col-12">
          <TenantsTable />
          <TenantsDrawer />
        </div>
      </div>
    </PageFormat>
  );
}
