import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";

/**
 * Get Activity Logs 
 * @returns {Activity Logs Response}
 */
export const getActivityLogs = async (params: any): Promise<any> =>
  await api.get(Endpoints.ACTIVITIES, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });
