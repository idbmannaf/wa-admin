import PageFormat from "@/components/page-format/PageFormat";
import TowersTable from "./table/Table"

export default function TowersPage() {
  return (
    <PageFormat title="Towers | iThink RMS" description="Towers Page">
      <div className="row">
        <div className="col-12">
          <TowersTable />
        </div>
      </div>
    </PageFormat>
  );
}
