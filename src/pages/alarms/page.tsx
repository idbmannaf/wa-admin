import PageFormat from "@/components/page-format/PageFormat";
import AlarmsTable from "./table/Table";

export default function AlarmsPage() {
  return (
    <PageFormat title="Alarms | iThink RMS" description="Alarms Page">
      <div className="row">
        <div className="col-12">
          <AlarmsTable />
        </div>
      </div>
    </PageFormat>
  );
}
