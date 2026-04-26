

import PageFormat from "@/components/page-format/PageFormat";
import Tabs from "./tabs";

export default function TowerDetails() {
  return (
    <PageFormat title="Tower Details | iThinkRMS" description="Towers Details Page">
      <div className="row">
        <div className="col-12">
          <Tabs />
        </div>
      </div>
    </PageFormat>
  );
}
