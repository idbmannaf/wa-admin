import PageFormat from "@/components/page-format/PageFormat";
import CompaniesTable from "./table/Table";
import CompaniesDrawer from "./drawer/Drawer";

export default function CompaniesPage() {
  return (
    <PageFormat title="Zones | Sarbs" description="Zones Page">
      <div className="row">
        <div className="col-12">
          <CompaniesTable />
          <CompaniesDrawer />
        </div>
      </div>
    </PageFormat>
  );
}
