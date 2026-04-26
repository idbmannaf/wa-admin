import PageFormat from "@/components/page-format/PageFormat";
import TemporaryDisabledAlarmTable from './table/Table'
export default function TemporaryDisabledAlarm() {
  return (
    <PageFormat title="Temporary Disabled Alarms | iThink RMS" description="Temporary Disabled Alarms Page">
      <div className="row">
        <div className="col-12">
            <TemporaryDisabledAlarmTable/>
        </div>
      </div>
    </PageFormat>
  );
}
