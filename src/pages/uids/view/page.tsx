import PageFormat from "@/components/page-format/PageFormat";
import Tabs from "./tabs";

export default function UidViewPage() {
  return (
    <PageFormat title="UID Details | Sarbs" description="UID Details Page">
      <div className="row">
        <div className="col-12">
          <Tabs />
          <br />
        </div>
      </div>
    </PageFormat>
  );
}
