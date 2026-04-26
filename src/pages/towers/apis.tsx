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
