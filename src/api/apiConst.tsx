/** Version parameter for endpoint URL */
const VERSION_URL = "/api/v1";

/** endpoint URLs */
const AUTH_URL = VERSION_URL + "/auth";
const USERS_URL = VERSION_URL + "/users";
const RFID_USERS_URL = VERSION_URL + "/rfid-users";
const ROLES_URL = VERSION_URL + "/roles";
const ACTIONS_URL = VERSION_URL + "/actions";
const USER_ROLE_URL = VERSION_URL + "/user-role";
const TENANTS_URL = VERSION_URL + "/tenants";
const ALARMS_URL = VERSION_URL + "/alarms";
const COMPANIES_URL = VERSION_URL + "/companies";
const COUNTRIES_URL = VERSION_URL + "/countries";
const TOWERS_URL = VERSION_URL + "/towers";
const CLUSTERS_URL = VERSION_URL + "/clusters";
const REGIONS_URL = VERSION_URL + "/regions";
const ZONES_URL = VERSION_URL + "/zones";
const SETTING_URL = VERSION_URL + "/reporting/chart-settings";
const REPORTS_URL = VERSION_URL + "/reports";
const REPORTING_URL = VERSION_URL + "/reporting";
const ADMIN_ROLES_URL = VERSION_URL + "/authorization/admin-roles";
const ADMIN_MEMBERS_URL = VERSION_URL + "/admin-members";
const ACTIVITIES_URL = VERSION_URL + "/activities";
const ADMIN_INVITATIONS_URL = VERSION_URL + "/admin-invitations";
const OFFLINE_HISTORIES_URL = VERSION_URL + "/towers-monitors/get-offline-histories";
const ALARM_MANAGEMENT_URL = VERSION_URL + "/alarm-management";

/**
 * Enum with all api endpoints
 * @readonly
 * @enum {string}
 */
export const Endpoints = Object.freeze({
  AUTH: AUTH_URL,
  USERS: USERS_URL,
  ROLES: ROLES_URL,
  ACTIONS: ACTIONS_URL,
  USER_ROLE: USER_ROLE_URL,
  RFID_USERS: RFID_USERS_URL,
  TENANTS: TENANTS_URL,
  COMPANIES: COMPANIES_URL,
  COUNTRIES: COUNTRIES_URL,
  TOWERS: TOWERS_URL,
  CLUSTERS: CLUSTERS_URL,
  REGIONS: REGIONS_URL,
  ZONES: ZONES_URL,
  SETTING: SETTING_URL,
  ALARMS: ALARMS_URL,
  REPORTS: REPORTS_URL,
  REPORTING: REPORTING_URL,
  ADMIN_ROLES: ADMIN_ROLES_URL,
  ADMIN_MEMBERS: ADMIN_MEMBERS_URL,
  ACTIVITIES: ACTIVITIES_URL,
  ADMIN_INVITATIONS: ADMIN_INVITATIONS_URL,
  OFFLINE_HISTORIES: OFFLINE_HISTORIES_URL,
  ALARM_MANAGEMENT: ALARM_MANAGEMENT_URL,
});

/**
 * API response status codes enum
 * @readonly
 * @enum {number}
 */
export const ResponseStatus = Object.freeze({
  SUCCESS: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  UNAUTHORIZED: 401,
  TOKEN_EXPIRED: 403,
  NOT_FOUND: 404,
  DENIED: 412,
  REDIRECT: 503,
});

/**
 * Default amount of record per page from API
 *
 */
export const DEFAULT_RESULTS_PER_PAGE = 20;
export const DEFAULT_ALL_RESULTS_PER_PAGE = 60;
export const PER_PAGE_SIZE = 20;

export const DEFAULT_API_PARAMS = {
  limit: DEFAULT_RESULTS_PER_PAGE,
  offset: 0,
};
