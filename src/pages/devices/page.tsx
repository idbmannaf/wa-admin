import PageFormat from "@/components/page-format/PageFormat";
import DevicesTable from "./table/Table";
import DevicesDrawer from "./drawer/Drawer";

export default function DevicesPage() {
  return (
    <PageFormat title="Devices | Sarbs" description="Devices Page">
      <div className="row">
        <div className="col-12">
              <DevicesTable />
              <DevicesDrawer />
        </div>
      </div>
    </PageFormat>
  );
}
