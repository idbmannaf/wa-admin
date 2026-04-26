import * as ACTIVITY_LOGS from "@/pages/activity-log/router";
import * as ADMIN_USERS_ROUTER from "@/pages/admin-users/router";
import * as ALRAMS_ROUTER from "@/pages/alarms/router";
import * as CHANGE_PASSWORD from "@/pages/change-password/router";
import * as COMPANIES_USERS from "@/pages/companies-users/router";
import * as COMPANIES_ROUTER from "@/pages/companies/router";
import * as DASHBOARD_ROUTER from "@/pages/dashboard/router";
import * as OFFLINE_hISTORIES from "@/pages/offline-histories/router";
import * as PROFILE_ROUTER from "@/pages/profile/router";
import * as REPORTS_DOWNLOAD_ROUTER from "@/pages/reports-download/router";
import * as ROLES_ROUTERS from "@/pages/roles/router";
import * as SETTING_ROUTER from "@/pages/setting/router";
import * as TENANTS_ROUTER from "@/pages/tenants/router";
import * as TOWERS_ROUTER from "@/pages/towers/router";
import * as USER_ROUTER from "@/pages/users/router";
import * as TEMPORARY_DISABLED_ALARMS_ROUTER from "@/pages/alarms/temporary-disabled-alarms/routes";
import * as DEVICES_ROUTER from "@/pages/devices/router";
import * as UIDS_ROUTER from "@/pages/uids/router";

export const PRIVATE_ROUTERS = {
  ...DASHBOARD_ROUTER,
  ...TENANTS_ROUTER,
  ...COMPANIES_ROUTER,
  ...USER_ROUTER,
  ...TOWERS_ROUTER,
  ...ADMIN_USERS_ROUTER,
  ...PROFILE_ROUTER,
  ...CHANGE_PASSWORD,
  ...SETTING_ROUTER,
  ...ALRAMS_ROUTER,
  ...TEMPORARY_DISABLED_ALARMS_ROUTER,
  ...REPORTS_DOWNLOAD_ROUTER,
  ...COMPANIES_USERS,
  ...ROLES_ROUTERS,
  ...ACTIVITY_LOGS,
  ...OFFLINE_hISTORIES,
  ...DEVICES_ROUTER,
  ...UIDS_ROUTER,
};
