import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";
import { AlarmType } from "./type";
import { UtilHelper } from "@/utils";

/**
 * Get Alarms List
 * @returns {Alarms List Response}
 */
export const getAlarms = async (params: any): Promise<any> => {
  params && UtilHelper.removeUndefined(params);
  delete params?.reportType;

  const searchParams: any = { ...params };

  if (params?.startDate) {
    searchParams["fromDate"] = params?.startDate;
    delete searchParams?.startDate;
  }

  if (params?.endDate) {
    searchParams["toDate"] = params?.endDate;
    delete searchParams?.endDate;
  }

  return await api.get(Endpoints.ALARMS, {
    params: { ...DEFAULT_API_PARAMS, ...searchParams },
  });
};

/**
 * Get All Alarms List
 * @returns {Alarms List Response}
 */
export const getAllAlarms = async (params: any): Promise<any> =>
  await api.get(Endpoints.ALARMS, {
    params: { ...params },
  });
/**
 * Get Alarm By ID
 * @returns {Alarm Response}
 */
export const getAlarmById = async (
  id: string | number | undefined
): Promise<any> => await api.get(Endpoints.ALARMS + "/" + id);

/**
 * Create Alarm
 * @returns {Alarm Response}
 */
export const createAlarm = async (params: AlarmType): Promise<any> =>
  await api.post(Endpoints.ALARMS + "/start", { ...params });

/**
 * Create Alarm
 * @returns {Alarm Response}
 */
export const endAlarm = async (params: AlarmType): Promise<any> =>
  await api.patch(Endpoints.ALARMS + "/end" + params.id, {
    ...params,
  });

/**
 * Delete Alarm
 * @returns {Alarm Response}
 */
export const deleteAlarm = async (id: string | number): Promise<any> =>
  await api.delete(Endpoints.ALARMS + "/" + id);

/**
 * Get Alarm By Tower Id
 * @returns {Alarms Response}
 */
export const getAlarmsByTowerId = async (
  id: undefined | string,
  search?: any
): Promise<any> => {
  search && UtilHelper.removeUndefined(search);

  return await api.get(Endpoints.ALARMS + "/" + id, {
    params: {
      ...DEFAULT_API_PARAMS,
      ...search,
    },
  });
};

/**
 * Get All Alarms List within time period
 * @returns {Alarms List Response}
 */
export const getAlarmsByTowerIdAndTime = async (params: any): Promise<any> =>
  await api.get(Endpoints.ALARMS + "/time-period", {
    params: { ...params },
  });

/**
 * Get  Alarms Base List
 * @returns {Alarms Base List Response}
 */
export const getAlarmsBaseList = async (): Promise<any> =>
  await api.get(Endpoints.ALARMS + "/base-list");
