import PageFormat from "@/components/page-format/PageFormat";
import ReportsDownloadTable from "./table/Table";

export default function ReportsDownloadPage() {
  return (
    <PageFormat
      title="Reports Download| Sarbs"
      description="Reports Download Page"
    >
      <div className="row">
        <div className="col-12">
          <ReportsDownloadTable />
        </div>
      </div>
    </PageFormat>
  );
}
