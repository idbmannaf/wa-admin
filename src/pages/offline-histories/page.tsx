import PageFormat from "@/components/page-format/PageFormat";
import OfflineHistoryTable from "./table/Table";

export default function OfflineHitories() {
  return (
    <PageFormat title="Offline Histories | iThink RMS" description="Offline Histories">
      <div className="row">
        <div className="col-12">
          <OfflineHistoryTable />
        </ div>
      </ div>
    </ PageFormat>);
}
