import PageFormat from "@/components/page-format/PageFormat";
import TenantsTable from "./table/Table";

export default function ActivityLogPage() {
  return (
    <PageFormat title="Activity | Sarbs" description="Activity Page">
      <div className="row">
        <div className="col-12">
          <TenantsTable />
        </div>
      </div>
    </PageFormat>
  );
}
