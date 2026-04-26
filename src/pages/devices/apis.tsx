import { api } from "@/api/apiHelper";
import { DEFAULT_API_PARAMS } from "@/api/apiConst";
import * as devicesType from "./type";

const DEVICES_ENDPOINT = "/api/v1/devices";

/**
 * Get Devices List
 * @returns {Devices List Response}
 */
export const getDevices = async (
  params: any
): Promise<devicesType.DevicesType[]> =>
  await api.get(DEVICES_ENDPOINT, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get All Devices List
 * @returns {Devices List Response}
 */
export const getAllDevices = async (
  params: any
): Promise<devicesType.DevicesType[]> =>
  await api.get(DEVICES_ENDPOINT, { params: { ...params } });

/**
 * Get Device By ID
 * @returns {Device Response}
 */
export const getDeviceById = async (
  id: string | number | undefined
): Promise<devicesType.DevicesType> =>
  await api.get(DEVICES_ENDPOINT + "/" + id);

/**
 * Create Device
 * @returns {Device Response}
 */
export const createDevice = async (
  params: devicesType.DevicePayloadType
): Promise<devicesType.DevicesType> =>
  await api.post(DEVICES_ENDPOINT, { ...params });

/**
 * Update Device
 * @returns {Device Response}
 */
export const editDevice = async (
  params: devicesType.DevicePayloadType & { id: number | string }
): Promise<devicesType.DevicesType> => {
  const { id, ...payload } = params;
  return await api.patch(DEVICES_ENDPOINT + "/" + id, payload);
};

/**
 * Delete Device
 * @returns {Device Response}
 */
export const deleteDevice = async (
  id: string | number
): Promise<devicesType.DevicesType> =>
  await api.delete(DEVICES_ENDPOINT + "/" + id);

/**
 * Get Device Counts
 * @returns {Device Counts Response}
 */
export const getDeviceCounts = async (): Promise<devicesType.DeviceCountsType> =>
  await api.get(DEVICES_ENDPOINT + "/counts");
