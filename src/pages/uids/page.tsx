import PageFormat from "@/components/page-format/PageFormat";
import UidsTable from "./table/Table";
import UidsDrawer from "./drawer/Drawer";

export default function UidsPage() {
  return (
    <PageFormat title="Uids | Sarbs" description="Uids Page">
      <div className="row">
        <div className="col-12">
          <UidsTable />
          <UidsDrawer />
        </div>
      </div>
    </PageFormat>
  );
}
