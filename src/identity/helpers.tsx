import cookie from "react-cookies";
import { jwtDecode } from "jwt-decode";
import { JwtPayload } from "@/identity/type";

interface MyWindow extends Window { }
declare var window: MyWindow;

export const SESSION_TOKEN = "session-token-admin";
export const ROLES_PERMISSIONS = "roles-permissions-admin";
export const SUPER_ADMIN = "SUPER_ADMIN";

/**
 * Save token in a cookie
 * @param {string} accessToken
 * @param {string} expireAt
 * @param {string} refreshToken
 */
export const saveTokens = (accessToken: string, refreshToken: string) => {
  const decoded: JwtPayload = jwtDecode(accessToken);
  const adminUser = { username: decoded.username, id: decoded.sub };

  const value = {
    accessToken,
    refreshToken,
    adminUser,
    isOwner: decoded.roles.includes(SUPER_ADMIN),
    expireAt: decoded.exp,
  };
  cookie.save(SESSION_TOKEN, value, { path: "/" });
};

/**
 * Save roles and permissions in a cookie
 * @param {Array<string>} roles
 * @param {Array<string>} permissions
 */
export const saveRolesPermissions = (
  roles: string[],
  permissions?: string[],
  actions?: string[],
  companies?: number[]
) => {
  const value = { roles, permissions, actions, companies };
  cookie.save(ROLES_PERMISSIONS, value, { path: "/" });
};

/**
 * Loads token from session cookie
 * @returns {object}
 */
export const getTokens = () => {
  const value = cookie.load(SESSION_TOKEN);

  return {
    isOwner: value && value.isOwner,
    accessToken: value && value.accessToken,
    expireAt: value && value.expireAt,
    user: value && value.adminUser,
    refreshToken: value && value.refreshToken,
  };
};

/**
 * Loads token from session cookie
 * @returns {object}
 */
export const getRolesPermissions = () => {
  const value = cookie.load(ROLES_PERMISSIONS);

  return {
    roles: value && value.roles,
    permissions: value && value.permissions,
    actions: value && value.actions,
    companies: value && value.companies,
  };
};

/**
 * Deletes the session cookie
 */
export const clearTokens = () => {
  cookie.remove(ROLES_PERMISSIONS, { path: "/" });
  cookie.remove(SESSION_TOKEN, { path: "/" });
};

/**
 * Checks if the user is authenticated
 * @returns {boolean}
 */
export const isAuthenticated = (): boolean => {
  const { accessToken, expireAt } = getTokens();
  return accessToken != null && expireAt != null;
};

/**
 * Logout user, i.e. clear tokens
 */
export const logout = async () => {
  clearTokens();
  window.location.href = "/sign-in";
};
