import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";
import * as adminUsersType from "./type";

/**
 * Get Admin Users List
 * @returns {Admin Users List Response}
 */
export const getAdminUsers = async (params: any): Promise<any> =>
  await api.get(Endpoints.ADMIN_MEMBERS, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get Admin User By ID
 * @returns {Admin User Response}
 */
export const getAdminUserById = async (
  id: string | number | undefined
): Promise<any> => await api.get(Endpoints.ADMIN_MEMBERS + "/" + id);

/**
 * Send Invitation
 * @returns {Send Invitation Response}
 */
export const sentInvitations = async (params: any): Promise<any> =>
  await api.post(Endpoints.ADMIN_INVITATIONS, params);

/**
 * Create Admin User
 * @returns {Admin User Response}
 */
export const createAdminUser = async (params: any): Promise<any> =>
  await api.post(Endpoints.ADMIN_MEMBERS, params);

/**
 * Create Admin User
 * @returns {Admin User Response}
 */
export const editAdminUser = async (
  params: adminUsersType.AdminUsersType
): Promise<any> =>
  await api.patch(Endpoints.ADMIN_MEMBERS + "/" + params.id, {
    ...params,
  });

/**
 * Delete Admin User
 * @returns {Admin User Response}
 */
export const deleteAdminUser = async (id: string | number): Promise<any> =>
  await api.delete(Endpoints.ADMIN_MEMBERS + "/" + id);

/**
 * Get Admin Users Invitation List
 * @returns {Admin Users List Response}
 */
export const getAdminInvitation = async (params: any): Promise<any> =>
  await api.get(Endpoints.ADMIN_INVITATIONS, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Delete Admin Invitations
 * @returns {Admin User Response}
 */
export const deleteAdminInvitation = async (
  id: string | number
): Promise<any> => await api.delete(Endpoints.ADMIN_INVITATIONS + "/" + id);

/**
 * Create Active Members
 * @returns {Admin User Response}
 */
export const deactiveAdminUser = async (
  params: adminUsersType.AdminUsersType
): Promise<any> =>
  await api.patch(Endpoints.ADMIN_MEMBERS + "/" + params.id, {
    ...params,
  });
