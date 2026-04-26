import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";

/**
 * Get Statics
 * @returns {Statics Response}
 */
export const getStatics = async (): Promise<any> =>
  await api.get(Endpoints.REPORTING + "/tower-stats");

/**
 * Get Tower Info
 * @returns {GetTowerInfo Response}
 */
export const getTowerInfo = async (): Promise<any> =>
  await api.get(Endpoints.TOWERS + "/counts");

/**
 * Get Company Members
 * @returns {Company Members Response}
 */
export const getCompanyMembersInfo = async (params: any): Promise<any> =>
  await api.get(Endpoints.COMPANIES + "/members/all", {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get Alarms
 * @returns {Company Members Response}
 */
export const getCriticalAlarms = async (): Promise<any> =>
  await api.get(Endpoints.ALARMS + "/all-active?severityType=critical");

export const getMajorAlarms = async (): Promise<any> =>
  await api.get(Endpoints.ALARMS + "/all-active?severityType=major");

export const getMinorAlarms = async (): Promise<any> =>
  await api.get(Endpoints.ALARMS + "/all-active?severityType=minor");
