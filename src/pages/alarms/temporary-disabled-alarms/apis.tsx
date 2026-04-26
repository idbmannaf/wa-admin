import { DEFAULT_API_PARAMS, Endpoints } from "@/api/apiConst";
import { api } from "@/api/apiHelper";
import { UtilHelper } from "@/utils";

export const getTemporaryDisabledAlarms = async (params: any): Promise<any> => {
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

  return await api.get(Endpoints.ALARM_MANAGEMENT+"/temporary-closure", {
    params: { ...DEFAULT_API_PARAMS, ...searchParams },
  });
};