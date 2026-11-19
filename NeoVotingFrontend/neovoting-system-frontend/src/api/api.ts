import axios, { type InternalAxiosRequestConfig } from "axios";
import { toast } from "react-hot-toast";
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "../utils/token";

// Standard ProblemDetails contract from ASP.NET / FluentValidation
export type ProblemDetails = {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  errors?: Record<string, string[]>;
  traceId?: string;
};

// Application-level normalized error extending JavaScript Error
export type AppError = Error & {
  code?: string;
  status?: number;
  errors?: Record<string, string[]>;
};

// 1. Base Axios Instance
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:7057/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// 2. Request Interceptor: Centralized header & cookie attachment
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  // A. Attach JWT Bearer token if present from localStorage
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // B. Attach cookies ONLY to endpoints under /cookies/ (login, refresh-token, logout)
  const url = (config.url || "").toLowerCase();
  config.withCredentials = url.includes("/cookies/");

  return config;
});

// 3. Response Interceptor: Seamless refresh on 401 & Unified Error Normalization
api.interceptors.response.use(
  (response) => {
    console.log("[api] Response received:", response);
    return response;
  },

  async (error) => {
    console.log("[api] Error response received:", error);

    // Network / Offline error
    if (!error.response) {
      const message = "Network error: Server is offline or unreachable.";

      const offlineError: AppError = new Error(message);
      offlineError.code = "NETWORK_ERROR";
      offlineError.status = 0;
      offlineError.errors = {};

      toast.error(message);
      return Promise.reject(offlineError);
    }

    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    const status = error.response.status;
    const url = (originalRequest.url || "").toLowerCase();

    // Endpoints that must never attempt a refresh on 401:
    // Any endpoint under /cookies/ (login, refresh-token) and user registration
    //since 401 will be returned for invalid credentials , but not for expired tokens
    const isAuthEndpoint =
      url.includes("/cookies/login") ||
      url.includes("/cookies/refresh-token") ||
      url.includes("/auth/register");

    // 4. On 401 for protected business routes, attempt silent refresh ONCE:
    if (status === 401 && !isAuthEndpoint && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        console.log(
          "[api] 401 encountered on protected action. Attempting silent refresh...",
        );
        const expiredToken = getAccessToken();

        // Call the new cookies refresh endpoint
        const refreshResponse = await axios.post<{ accessToken: string }>(
          `${api.defaults.baseURL}/Auth/cookies/refresh-token`,
          {},
          {
            withCredentials: true, // Sends the refresh cookie & accepts rotated cookie
            headers: {
              Authorization: expiredToken ? `Bearer ${expiredToken}` : "",
            },
          },
        );

        const newAccessToken = refreshResponse.data.accessToken;
        console.log(
          "[api] Silent refresh succeeded. Updating token and retrying request.",
        );

        // Save new token to storage
        setAccessToken(newAccessToken);

        // Update failed request authorization header and replay
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        console.warn(
          "[api] Refresh token expired or rejected. Stopping retry chain.",
        );
        clearAccessToken();
        window.location.href = "/login";
        // Fall through to standard error handling
      }
    }

    // 5. Standard RFC 7807 ProblemDetails Error Normalization
    const problem: ProblemDetails = error.response.data || {};

    const fieldErrors = problem.errors
      ? Object.values(problem.errors).flat().join(" ")
      : "";

    const message =
      fieldErrors ||
      problem.detail ||
      problem.title ||
      problem.type ||
      "An unexpected error occurred.";

    const uiError: AppError = new Error(message);
    uiError.code = problem.type ?? error.response.statusText ?? "UNKNOWN_ERROR";
    uiError.status = problem.status ?? error.response.status ?? 500;
    uiError.errors = problem.errors ?? {};

    return Promise.reject(uiError);
  },
);
