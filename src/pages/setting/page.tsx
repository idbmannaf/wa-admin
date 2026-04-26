import PageFormat from "@/components/page-format/PageFormat";
import Preference from "./preference/Preference";

export default function SettingPage() {
  return (
    <PageFormat title="Setting | Sarbs" description="setting Page">
      <div className="row pb-3">
        <div className="col-12">
          <Preference />
        </div>
      </div>
    </PageFormat>
  );
}
