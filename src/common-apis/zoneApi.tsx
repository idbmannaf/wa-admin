import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";

/**
 * Get Zones List
 * @returns {Zones List Response}
 */
export const getZones = async (params: any): Promise<any[]> =>
  await api.get(Endpoints.ZONES, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get All Zones List
 * @returns {Zones List Response}
 */
export const getAllZones = async (params: any): Promise<any[]> =>
  await api.get(Endpoints.ZONES, { params: { ...params } });
