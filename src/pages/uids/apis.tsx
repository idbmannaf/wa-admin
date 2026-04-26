import { api } from "@/api/apiHelper";
import { DEFAULT_API_PARAMS } from "@/api/apiConst";
import * as uidsType from "./type";

const UIDS_ENDPOINT = "/api/v1/uids";
const DISPENSES_ENDPOINT = "/api/v1/dispenses";

/**
 * Get Uids List
 * @returns {Uids List Response}
 */
export const getUids = async (
  params: any
): Promise<uidsType.UidsType[]> =>
  await api.get(UIDS_ENDPOINT, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get Uid By ID
 * @returns {Uid Response}
 */
export const getUidById = async (
  id: string | number | undefined
): Promise<uidsType.UidsType> => await api.get(UIDS_ENDPOINT + "/" + id);

/**
 * Get Uid Summary By ID
 * @returns {Uid Summary Response}
 */
export const getUidSummary = async (
  id: string | number | undefined
): Promise<uidsType.UidSummaryType> =>
  await api.get(UIDS_ENDPOINT + "/" + id + "/summary");

/**
 * Create Uid
 * @returns {Uid Response}
 */
export const createUid = async (
  params: uidsType.UidPayloadType
): Promise<uidsType.UidsType> => await api.post(UIDS_ENDPOINT, { ...params });

/**
 * Update Uid
 * @returns {Uid Response}
 */
export const editUid = async (
  params: uidsType.UidPayloadType & { id: number | string }
): Promise<uidsType.UidsType> => {
  const { id, ...payload } = params;
  return await api.patch(UIDS_ENDPOINT + "/" + id, payload);
};

/**
 * Delete Uid
 * @returns {Uid Response}
 */
export const deleteUid = async (
  id: string | number
): Promise<uidsType.UidsType> => await api.delete(UIDS_ENDPOINT + "/" + id);

/**
 * Update Uid Status
 * @returns {Uid Response}
 */
export const updateUidStatus = async (params: {
  id: number | string;
  status: uidsType.UidStatusType;
}): Promise<uidsType.UidsType> =>
  await api.post(UIDS_ENDPOINT + "/" + params.id + "/status", {
    id: params.id,
    status: params.status,
  });

/**
 * Get Uid Counts
 * @returns {Uid Counts Response}
 */
export const getUidCounts = async (): Promise<uidsType.UidCountsType> =>
  await api.get(UIDS_ENDPOINT + "/counts");

/**
 * Create UID transaction
 * @returns {Transaction Response}
 */
export const createUidTransaction = async (params: {
  id: number | string;
  payload: uidsType.CreateTransactionPayloadType;
}): Promise<uidsType.TransactionType> =>
  await api.post(UIDS_ENDPOINT + "/" + params.id + "/transaction", params.payload);

/**
 * Get UID transactions
 * @returns {Transaction List Response}
 */
export const getUidTransactions = async (params: {
  id: number | string;
  query?: any;
}): Promise<uidsType.TransactionType[]> =>
  await api.get(UIDS_ENDPOINT + "/" + params.id + "/transaction", {
    params: { ...DEFAULT_API_PARAMS, ...(params.query || {}) },
  });

/**
 * Get dispenses list
 * @returns {Dispenses List Response}
 */
export const getDispenses = async (params: any): Promise<uidsType.DispenseType[]> =>
  await api.get(DISPENSES_ENDPOINT, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });
