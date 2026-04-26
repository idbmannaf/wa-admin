import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";

/**
 * Get Clusters List
 * @returns {Clusters List Response}
 */
export const getClusters = async (params: any): Promise<any[]> =>
  await api.get(Endpoints.CLUSTERS, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get All Clusters List
 * @returns {Clusters List Response}
 */
export const getAllClusters = async (params: any): Promise<any[]> =>
  await api.get(Endpoints.CLUSTERS, { params: { ...params } });
