import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";
import * as adminUsersType from "./type";

/**
 * Get Users List
 * @returns {Users List Response}
 */
export const getAllUsers = async (): Promise<any> =>
  await api.get(Endpoints.USERS);

/**
 * Get Admin Users List
 * @returns {Admin Users List Response}
 */
export const getAdminUsers = async (params: any): Promise<any> =>
  await api.get(Endpoints.USERS + "/admins", {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get Admin User By ID
 * @returns {Admin User Response}
 */
export const getAdminUserById = async (
  id: string | number | undefined
): Promise<any> => await api.get(Endpoints.USERS + "/admins/" + id);

/**
 * Create Admin User
 * @returns {Admin User Response}
 */
export const createAdminUser = async (params: any): Promise<any> =>
  await api.post(Endpoints.USERS + "/admins", params);

/**
 * Create Admin User
 * @returns {Admin User Response}
 */
export const editAdminUser = async (
  params: adminUsersType.AdminUsersType
): Promise<any> =>
  await api.patch(Endpoints.USERS + "/admins/" + params.id, {
    ...params,
  });

/**
 * Delete Admin User
 * @returns {Admin User Response}
 */
export const deleteAdminUser = async (id: string | number): Promise<any> =>
  await api.delete(Endpoints.USERS + "/admins/" + id);
