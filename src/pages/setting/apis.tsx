import { api } from "@/api/apiHelper";
import { Endpoints } from "@/api/apiConst";

/**
 * GET Setting
 * @returns {Setting  List Response}
 */
export const getSetting = async (params: any): Promise<any> =>
  await api.get(Endpoints.SETTING, { params: { ...params } });

/**
 * PUT Setting
 * @returns {Setting  Response}
 */
export const postSetting = async (params: any): Promise<any> =>
  await api.put(Endpoints.SETTING, { ...params });
