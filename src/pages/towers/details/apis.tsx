import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";
import { UtilHelper } from "@/utils";
import * as towersType from "./type";

/**
 * Get Towers List
 * @returns {Towers List Response}
 */
export const getTowers = async (search?: any): Promise<any> => {
  search && UtilHelper.removeUndefined(search);

  return await api.get(Endpoints.TOWERS, {
    params: {
      ...DEFAULT_API_PARAMS,
      ...search,
    },
  });
};

/**
 * Get All Towers List
 * @returns {Towers List Response}
 */
export const getAllTowers = async (params: any): Promise<any> => {
  return await api.get(Endpoints.TOWERS, { params: { ...params } });
};

/**
 * Get Tower By ID
 * @returns {Tower Response}
 */
export const getTowerById = async (
  id: string | number | undefined
): Promise<any> => await api.get(Endpoints.TOWERS + "/" + id);

/**
 * Create Tower
 * @returns {Tower Response}
 */
export const createTower = async (params: any): Promise<any> =>
  await api.post(Endpoints.TOWERS, params);

/**
 * Create Tower
 * @returns {Tower Response}
 */
export const editTower = async (params: towersType.TowersType): Promise<any> =>
  await api.patch(Endpoints.TOWERS + "/" + params.id, {
    ...params,
  });

/**
 * Delete Tower
 * @returns {Tower Response}
 */
export const deleteTower = async (id: string | number): Promise<any> =>
  await api.delete(Endpoints.TOWERS + "/" + id);

/**
 * Get Current Temporary Disabled Alarms 
 * @param {string | number} id - Tower ID
 * @return {Alarms Response}
 * */

/**
 * Get All Base Alarm List
 * @returns {Alarm Response}
 */
export const baseAlarmList = async (): Promise<any> =>
  await api.get(Endpoints.ALARMS + "/base-list", );

/**
 * Get All Disabled Alarm for a specific tower
 * @param {string | number} id - Tower ID 
 * @returns {Disabled Alarm List}
 */
export const getDisabledAlarmsForSpecificTower = async (id: string | number): Promise<any> =>
  await api.get(Endpoints.ALARM_MANAGEMENT + "/disabled-alarms/" + id);

/**
 * Permanent Enable Or Disable a Alarm
 * @returns  {Tower Disabled Alarms Output | boolean}
 */
export const enableDisableAlarmState = async (params: any): Promise<any> => {
  return await api.post(Endpoints.ALARM_MANAGEMENT+'/disable-alarm', params);
}

/**
 * Get All Temporary Alarm Closure List of A Specific Tower
 * @param {string | number} id - Tower ID
 * @returns  {Tower Temporary Closure Output}
 */
export const getTemporaryDisabledAlarm = async (id: string | number): Promise<any> => 
  await api.get(Endpoints.ALARM_MANAGEMENT + "/temporary-closure/"+id);


/**
 * Enable or Clear Temporary Alarm 
 * @param {string | number} id - Tower ID
 * @returns  {boolean | void}
 */
export const enableTemporaryCloser = async (params: any): Promise<any> => 
    await api.post(Endpoints.ALARM_MANAGEMENT+"/temporary-closure/enable/", params);

