export const Alarms = [
    {
      name: "Mains Fail",
      uniqueName: "mains_fail",
      source: "AC Meter",
      isActive: true,
    },
    {
      name: "DC Low Voltage",
      uniqueName: "dc_low_voltage",
      source: "DC Meter",
      isActive: true,
    },
    {
      name: "Module Fault",
      uniqueName: "module_fault",
      source: "",
      isActive: true,
    },
    {
      name: "LLVD Fail",
      uniqueName: "llvd_fail",
      source: "DC Meter",
      isActive: true,
    },
    {
      name: "Smoke Alarm",
      uniqueName: "smoke_alarm",
      isActive: true,
    },
    {
      name: "Fan Fault",
      uniqueName: "fan_fault",
      isActive: true,
    },
    {
      name: "High Temp Alarm",
      uniqueName: "high_temp_alarm",
      isActive: true,
    },
    {
      name: "Door Open Alarm",
      uniqueName: "door_open_alarm",
      isActive: true,
    },
    {
      name: "Battery Threat Alarm",
      uniqueName: "battery_threat_alarm",
      isActive: true,
    },
  ];
  
  export const AlarmType = [
    { value: "rectifier", name: "Rectifier" },
    { value: "odc-controller", name: "ODC Controller" },
  ];
  