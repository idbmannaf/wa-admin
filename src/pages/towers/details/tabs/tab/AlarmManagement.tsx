
import PermanentDisableAlarm from "../components/DisabledAlarms";
import TemporaryAlarmCloserTable from "../components/TemporaryAlarmCloserTable";



export default function AlarmManagement() {
  return (
    <div className="p-4">
     <PermanentDisableAlarm />
     <TemporaryAlarmCloserTable/>
    </div>
  );
}
