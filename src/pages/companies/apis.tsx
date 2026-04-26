import { api } from "@/api/apiHelper";
import { Endpoints, DEFAULT_API_PARAMS } from "@/api/apiConst";
import * as companiesType from "./type";
import * as tenantsType from "@/pages/tenants/type";

/**
 * Get Companies List
 * @returns {Companies List Response}
 */
export const getCompanies = async (
  params: any
): Promise<companiesType.CompaniesType[]> =>
  await api.get(Endpoints.COMPANIES, {
    params: { ...DEFAULT_API_PARAMS, ...params },
  });

/**
 * Get Companies List
 * @returns {Companies List Response}
 */
export const getAllCompanies = async (
  params: any
): Promise<companiesType.CompaniesType[]> =>
  await api.get(Endpoints.COMPANIES, { params: { ...params } });

/**
 * Get Company By ID
 * @returns {Company Response}
 */
export const getCompanyById = async (
  id: string | number | undefined
): Promise<companiesType.CompaniesType> =>
  await api.get(Endpoints.COMPANIES + "/" + id);

/**
 * Create Company
 * @returns {Company Response}
 */
export const createCompany = async (
  params: companiesType.CompaniesType
): Promise<companiesType.CompaniesType> =>
  await api.post(Endpoints.COMPANIES, { ...params });

/**
 * Create Company
 * @returns {Company Response}
 */
export const editCompany = async (
  params: companiesType.CompaniesType
): Promise<companiesType.CompaniesType> =>
  await api.patch(Endpoints.COMPANIES + "/" + params.id, {
    ...params,
  });

/**
 * Delete Company
 * @returns {Company Response}
 */
export const deleteCompany = async (
  id: string | number
): Promise<companiesType.CompaniesType> =>
  await api.delete(Endpoints.COMPANIES + "/" + id);

/**
 * Send Invitation
 * @returns {Send Invitation Response}
 */
export const sendInvitation = async (params: {
  name: string;
  email: string;
}): Promise<any> =>
  await api.post(Endpoints.COMPANIES + "/invitations", { ...params });

/**
 * Get Company Tenants
 * @returns {Company Tenants Response}
 */
export const getCompanyTenants = async (
  params: any
): Promise<tenantsType.TenantsType[]> =>
  await api.get(Endpoints.COMPANIES + "/tenants", { params: { ...params } });

/**
 * Go to Company Dashboard
 * @returns {Company Dashboard Response}
 */
export const goToCompanyDashboard = async (params: {
  companyId: number;
}): Promise<tenantsType.TenantsType[]> =>
  await api.post(Endpoints.AUTH + "/admin-company-login", { ...params });

  
