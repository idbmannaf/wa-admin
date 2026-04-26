import { AlarmType } from "./constant";

export function getAlarmType(type: string) {
  const alarmType = AlarmType.find(
    (item: { value: string }) => item.value === type
  );
  if (alarmType) return alarmType?.name;
  return "";
}
