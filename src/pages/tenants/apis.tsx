import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";
import * as tenantsType from "./type";

/**
 * Get Tenants List
 * @returns {Tenants List Response}
 */
export const getTenants = async (params: any): Promise<any> =>
  await api.get(Endpoints.TENANTS, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get All Tenants List
 * @returns {Tenants List Response}
 */
export const getAllTenants = async (params: any): Promise<any> =>
  await api.get(Endpoints.TENANTS, {
    params: { ...params },
  });

/**
 * Get Tenant By ID
 * @returns {Tenant Response}
 */
export const getTenantById = async (
  id: string | number | undefined
): Promise<any> => await api.get(Endpoints.TENANTS + "/" + id);

/**
 * Create Tenant
 * @returns {Tenant Response}
 */
export const createTenant = async (params: any): Promise<any> =>
  await api.post(Endpoints.TENANTS, params);

/**
 * Create Tenant
 * @returns {Tenant Response}
 */
export const editTenant = async (
  params: tenantsType.TenantsType
): Promise<any> =>
  await api.patch(Endpoints.TENANTS + "/" + params.id, {
    ...params,
  });

/**
 * Delete Tenant
 * @returns {Tenant Response}
 */
export const deleteTenant = async (id: string | number): Promise<any> =>
  await api.delete(Endpoints.TENANTS + "/" + id);
