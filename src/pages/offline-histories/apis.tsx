import { DEFAULT_API_PARAMS, Endpoints } from "@/api/apiConst";
import { api } from "@/api/apiHelper";

/**
 * Get Activity Logs 
 * @returns {Activity Logs Response}
 */
export const getOfflineHistories = async (params: any): Promise<any> =>
  await api.get(Endpoints.OFFLINE_HISTORIES, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });
