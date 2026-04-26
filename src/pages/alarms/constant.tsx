export enum ALARM_NAMES {
  mains_fail = "mains_fail",
  dc_low_voltage = "dc_low_voltage",
  module_fault = "module_fault",
  llvd_fail = "llvd_fail",
  smoke_alarm = "smoke_alarm",
  fan_fault = "fan_fault",
  high_temp_alarm = "high_temp_alarm",
  door_open_alarm = "door_open_alarm",
  battery_threat_alarm = "battery_threat_alarm",
  security_breach = "security_breach",
}

export const AlarmType = [
  { value: "rectifier", name: "Rectifier" },
  { value: "odc-controller", name: "ODC Controller" },
];

export const AlarmTypeBasedOnAlarm = [
  {
    uniqueName: ALARM_NAMES.mains_fail,
    types: [
      { value: "rectifier", name: "Rectifier" },
      { value: "odc-controller", name: "ODC Controller" },
    ],
  },
  {
    uniqueName: ALARM_NAMES.dc_low_voltage,
    types: [{ value: "rectifier", name: "Rectifier" }],
  },
];

export const Alarms = [
  {
    name: "Mains Fail",
    uniqueName: "mains_fail",
    source: "AC Meter",
    isActive: true,
    icon: "mdi mdi-checkbox-blank-circle text-danger",
    color: "red",
    bg: "bg-danger",
    alarmIcon: "mdi mdi-battery-charging-low",
  },
  {
    name: "DC Low Voltage",
    uniqueName: "dc_low_voltage",
    source: "DC Meter",
    isActive: true,
    icon: "mdi mdi-checkbox-blank-circle text-orange",
    color: "#fb8c00",
    bg: "bg-orange",
    alarmIcon: "mdi mdi-battery-charging-low",
  },
  {
    name: "Module Fault",
    uniqueName: "module_fault",
    source: "",
    isActive: true,
    icon: "mdi mdi-checkbox-blank-circle text-purple",
    color: "purple",
    bg: "bg-purple",
    alarmIcon: "mdi mdi-fan-alert",
  },
  {
    name: "LLVD Fail",
    uniqueName: "llvd_fail",
    source: "DC Meter",
    isActive: true,
    icon: "mdi mdi-checkbox-blank-circle text-warning",
    color: "#ffbb44",
    bg: "bg-warning",
    alarmIcon: "mdi mdi-battery-alert-variant-outline",
  },
  {
    name: "Smoke Alarm",
    uniqueName: "smoke_alarm",
    isActive: true,
    icon: "mdi mdi-checkbox-blank-circle text-danger",
    color: "red",
    bg: "bg-danger",
    alarmIcon: "mdi mdi-battery-alert-variant-outline",
  },
  {
    name: "Fan Fault",
    uniqueName: "fan_fault",
    isActive: true,
    icon: "mdi mdi-checkbox-blank-circle text-orange",
    color: "#fb8c00",
    bg: "bg-orange",
    alarmIcon: "fas fa-temperature-high",
  },
  {
    name: "High Temp Alarm",
    uniqueName: "high_temperature_alarm",
    isActive: true,
    icon: "mdi mdi-checkbox-blank-circle text-warning",
    color: "purple",
    bg: "bg-warning",
    alarmIcon: "fas fa-temperature-high",
  },
  {
    name: "Door Open Alarm",
    uniqueName: "door_open_alarm",
    isActive: true,
    icon: "mdi mdi-checkbox-blank-circle text-warning",
    color: "#ffbb44",
    bg: "bg-warning",
    alarmIcon: "fas fa-temperature-high",
  },
  {
    name: "Battery Threat Alarm",
    uniqueName: "battery_threat_alarm",
    isActive: true,
    icon: "mdi mdi-checkbox-blank-circle text-pink",
    color: "#f06292",
    bg: "bg-pink",
    alarmIcon: "mdi mdi-battery-charging-low",
  },
  {
    name: "Security Breach Alarm",
    uniqueName: "security_breach",
    isActive: true,
    icon: "mdi mdi-checkbox-blank-circle text-pink",
    color: "#f06292",
    bg: "bg-pink",
    alarmIcon: "mdi mdi-battery-charging-low",
  },
];

export const alarmsTestItems = [
  {
    title: "Main Fails",
    icon: "mdi mdi-checkbox-blank-circle text-danger",
    start: 3.51,
    end: 12.38,
    color: "red",
  },
  {
    title: "Module Fault",
    icon: "mdi mdi-checkbox-blank-circle text-purple",
    start: 9.22,
    end: 23.45,
    color: "purple",
  },
  {
    title: "LLVD Fail",
    icon: "mdi mdi-checkbox-blank-circle text-warning",
    start: 1.24,
    end: 7.18,
    color: "#ffbb44",
  },
  {
    title: "DC Low Voltage",
    icon: "mdi mdi-checkbox-blank-circle text-orange",
    start: 5.37,
    end: 18.28,
    color: "#fb8c00",
  },
];

export const AlarmColumns = {
  id: "Site Code",
  alarmName: "Alarm Name",
  severityType: "Severity Type",
  type: "Alarm Type",
  duration: "Duration",
  source: "Source",
  seen: "Seen",
  active: "Active",
  startedAt: "Started At",
  endedAt: "Ended At",
};

export const AlarmDefaultColumns = [
  AlarmColumns.id,
  AlarmColumns.alarmName,
  AlarmColumns.severityType,
  AlarmColumns.type,
  AlarmColumns.source,
  AlarmColumns.source,
  AlarmColumns.startedAt,
  AlarmColumns.endedAt,
];

export const AlarmTableColumns = Object.values(AlarmColumns);
