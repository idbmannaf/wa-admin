import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";

/**
 * Get Regions List
 * @returns {Regions List Response}
 */
export const getRegions = async (params: any): Promise<any[]> =>
  await api.get(Endpoints.REGIONS, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get All Regions List
 * @returns {Regions List Response}
 */
export const getAllRegions = async (params: any): Promise<any[]> =>
  await api.get(Endpoints.REGIONS, { params: { ...params } });
