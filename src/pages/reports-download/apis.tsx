import { DEFAULT_API_PARAMS, Endpoints } from "@/api/apiConst";
import { api } from "@/api/apiHelper";
import { UtilHelper } from "@/utils";

/**
 * Report Download
 * @returns {Report Download}
 */
export const getReportUrl = async (params: any): Promise<any> =>
  await api.post(Endpoints.REPORTS, params);

/**
 * Get Report Download Link
 * @returns {Report Download Link}
 */
export const getReportDownloadUrl = async (
  requestId: string | undefined
): Promise<any> =>
  requestId && (await api.get(Endpoints.REPORTS + "/" + requestId));

/**
 * Get All Reports Download Link
 * @returns {Report Download Links}
 */
export const getAllReportsDownloadUrl = async (search?: any): Promise<any> => {
  search && UtilHelper.removeUndefined(search);

  return await api.get(Endpoints.REPORTS, {
    params: {
      ...DEFAULT_API_PARAMS,
      ...search,
    },
  });
};
