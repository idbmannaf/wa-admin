export enum DisabledAlarmColumns {
  chipId = "chipId",
  mnoSiteId = "mnoSiteId",
  name = "name",
  username = "username",
  isActive = "isActive",
  closedAt = "closedAt",

}

export const AlarmDefaultColumns = [
  DisabledAlarmColumns.chipId,
  DisabledAlarmColumns.mnoSiteId,
  DisabledAlarmColumns.name,
  DisabledAlarmColumns.username,
  DisabledAlarmColumns.isActive,
  DisabledAlarmColumns.closedAt,
];

export const TemporaryDisabledAlarmColumns = Object.values(DisabledAlarmColumns);
