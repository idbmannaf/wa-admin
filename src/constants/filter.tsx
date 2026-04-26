/**
 * Active Filter
 * @readonly
 * @array {string}
 */
export const STATUS = [
  {
    name: "Active",
    value: true,
  },
  {
    name: "In Active",
    value: false,
  },
];

/**
 * Off/Online Filter
 * @readonly
 * @array {string}
 */
export const OFF_ON_STATUS = [
  {
    name: "Online",
    value: true,
  },
  {
    name: "Offline",
    value: false,
  },
];

/**
 * Severity Filter
 * @readonly
 * @array {string}
 */
export const SEVERITY_TYPE = [
  {
    name: "Critical",
    value: "critical",
  },
  {
    name: "Major",
    value: "major",
  },
  {
    name: "Minor",
    value: "minor",
  },
];


/**
 *Resource Type
 * @readonly
 * @array {string}
 */
export const RESOURCE_TYPE = [
  {
    name: "Tower Alarms",
    value: "towerAlarms",
  },
  {
    name: "Notifications",
    value: "notifications",
  },
  {
    name: "Companies",
    value: "companies",
  },
  {
    name: "Towers",
    value: "towers",
  },
  {
    name: "Users",
    value: "users",
  },
  {
    name: "Tenants",
    value: "tenants",
  },
  {
    name: "Rfid Users",
    value: "rfidUsers",
  },
  {
    name: "Regions",
    value: "regions",
  },
  {
    name: "Zones",
    value: "zones",
  },
  {
    name: "Clusters",
    value: "clusters",
  },
];

/**
 * Actions Filter
 * @readonly
 * @array {string}
 */
export const ACTIONS = [
  {
    name: "Create",
    value: "create",
  },
  {
    name: "Update",
    value: "update",
  },
  {
    name: "Delete",
    value: "delete",
  },
  {
    name: "View",
    value: "view",
  },
  {
    name: "Member Invited",
    value: "member-invited",
  },
  {
    name: "Member Updated",
    value: "member-updated",
  },
  {
    name: "Member Deleted",
    value: "member-deleted",
  },
  {
    name: "Member invitation resent",
    value: "member-invitation-resent",
  },
  {
    name: "Tower smulock unlock request",
    value: "tower-smulock-unlock-request",
  }
];