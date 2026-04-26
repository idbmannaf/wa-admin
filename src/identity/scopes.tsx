/**
 * User Roles.
 * @readonly
 * @enum
 */
export enum UserRoles {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
}

/**
 * User Permissions.
 * @readonly
 * @enum
 */
export enum UserPermissions {
  TEST_WRITE = "test_write",
  TEST_READ = "test_read",
  TEST_DELETE = "test_delete",
  TOWER_UPDATE = "tower_update",
  TOWER_VIEW = "tower_view",
  TOWER_UNLOCK = "tower_unlock",
}

export enum UserActions {
  ADMIN_MEMBER_MANAGE = "ADMIN_MEMBER_MANAGE",
  TENANT_MANAGE = "TENANT_MANAGE",
  COMPANY_CREATE = "COMPANY_CREATE",
  TOWER_CREATE = "TOWER_CREATE",
  COMPANY_DASHBOARD_ACCESS = "COMPANY_DASHBOARD_ACCESS",
  COMPANY_SETTINGS_EDIT = "COMPANY_SETTINGS_EDIT",
  ACTIVITY_LOG_VIEW = "ACTIVITY_LOG_VIEW",
  DEVICE_CREATE = "DEVICE_CREATE",
  UID_CREATE = "UID_CREATE",
}
