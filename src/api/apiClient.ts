import axios from "axios";
import { getECommerceAPI } from "./generated";

// ✅ Create Axios Instance
const axiosInstance = axios.create();

// ✅ Request Interceptor (Attach Access Token)
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response Interceptor (Handle Refresh Token)
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest?._retry
    ) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem("refreshtoken");

      if (refreshToken) {
        try {
          const res = await axios.post(
            "/auth/refresh-token",
            { refreshToken }
          );

          const newToken = res.data.accessToken;

          // ✅ Save new token
          localStorage.setItem("token", newToken);

          // ✅ Retry original request
          originalRequest.headers.Authorization = `Bearer ${newToken}`;

          return axiosInstance(originalRequest);
        } catch (err) {
          // ❌ Refresh failed → logout
          localStorage.clear();
          window.location.href = "/login";
        }
      }
    }

    return Promise.reject(error);
  }
);

// ✅ Create API instance using Orval
export const api = getECommerceAPI(axiosInstance);

// (Optional) Export axios if needed elsewhere
export default axiosInstance;