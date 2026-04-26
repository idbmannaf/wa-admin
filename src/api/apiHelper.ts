import axios, { InternalAxiosRequestConfig, AxiosResponse } from "axios";
// import { message } from "antd";
import qs from "query-string";
import { saveTokens, getTokens, logout } from "@/identity/helpers";
import { ResponseStatus } from "./apiConst";
import { ENV } from "./config";
import { jwtDecode } from "jwt-decode";
import { JwtPayload } from "@/identity/type";

interface MyWindow extends Window {}
declare var window: MyWindow;

/** Setup an API instance */
export const api = axios.create({
  baseURL: ENV.API_HOST,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  paramsSerializer: (params) => {
    return qs.stringify(params, { arrayFormat: "index" });
  },
});

/**
 * Adds autherization headers to API calls
 * @param {InternalAxiosRequestConfig} request
 */
api.interceptors.request.use(
  async (
    request: InternalAxiosRequestConfig
  ): Promise<InternalAxiosRequestConfig<any>> => {
    const { accessToken, refreshToken } = getTokens();

    // Check if refresh token has expired
    if (refreshToken) {
      const decoded: JwtPayload = jwtDecode(refreshToken);

      if (new Date(decoded.exp * 1000).getTime() < new Date().getTime()) {
        logout();
        return Promise.reject("Refresh Token Expired");
      }
    }

    if (accessToken)
      request.headers["Authorization"] = `Bearer ${accessToken}`;
    return request;
  }
);

/** Response interceptor for API calls and refresh token handing */
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async function (error) {
    const originalRequest = error.config;

    if (error?.response.status.toString().startsWith("5")) {
      // message.error(error?.message);
      return Promise.reject(error);
    }

    if (
        error?.response?.status === ResponseStatus.UNAUTHORIZED &&
      !originalRequest._retry
    ) {
      const { refreshToken } = getTokens();

      originalRequest._retry = true;

      if(!refreshToken) return;

      try {
        const response = await fetch(
          ENV.API_HOST + "/api/v1/auth/refresh-token",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              refreshToken: refreshToken,
            }),
          }
        );
        const token: { data: { accessToken: string; refreshToken: string } } =
          await response.json();

        saveTokens(token.data.accessToken, token.data.refreshToken);

        axios.defaults.headers.common["Authorization"] =
          `Bearer ${token.data.accessToken}`;

          // Check if the request is retryable
          originalRequest._retry = true;  // Mark the request as retried
          if (!originalRequest._retryCount) {
            originalRequest._retryCount = 1;  // Set the initial retry count
          }

          // Retry only up to 2 attempts
          if (originalRequest._retryCount <= 2) {
            originalRequest._retryCount++;  // Increment retry count
            return api(originalRequest);  // Retry the request
          }
        

      } catch (_error: any) {
        if (_error.response && _error.response.data) {
          return Promise.reject(_error.response.data);
        }

        return Promise.reject(_error);
      }
    }
    return Promise.reject(error);
  }
);
