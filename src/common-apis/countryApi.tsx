import { api } from "@/api/apiHelper";
import { Endpoints } from "@/api/apiConst";

/**
 * Get Country List
 * @returns {Country List Response}
 */
export const getCountries = async (): Promise<any[]> =>
  await api.get(Endpoints.COUNTRIES);
