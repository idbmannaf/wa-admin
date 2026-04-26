import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";

/**
 * Get Role List
 * @returns {Roles List Response}
 */
export const getRoles = async (params: any): Promise<any> =>
  await api.get(Endpoints.ADMIN_ROLES, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get All Roles List
 * @returns {Roles List Response}
 */
export const getAllRoles = async (params: any): Promise<any> =>
  await api.get(Endpoints.ADMIN_ROLES, {
    params: { ...params },
  });

/**
 * Get Role By ID
 * @returns {Role Response}
 */
export const getRoleById = async (
  id: string | number | undefined
): Promise<any> => await api.get(Endpoints.ADMIN_ROLES + "/" + id);

/**
 * Create Role
 * @returns {Role Response}
 */
export const createRole = async (params: any): Promise<any> =>
  await api.post(Endpoints.ADMIN_ROLES, params);

/**
 * Create Role
 * @returns {Role Response}
 */
export const editRole = async (
  params: any
): Promise<any> =>
  await api.patch(Endpoints.ADMIN_ROLES + "/" + params.id, {
    ...params,
  });

/**
 * Delete Role
 * @returns {Role Response}
 */
export const deleteRole = async (id: string | number): Promise<any> =>
  await api.delete(Endpoints.ADMIN_ROLES + "/" + id);
