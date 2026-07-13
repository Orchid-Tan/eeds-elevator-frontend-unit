import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { ElMessage } from "element-plus";

/** 创建 axios 实例 */
const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

/** 请求拦截器 */
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 可在此处添加 token 等认证信息
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    return config;
  },
  (error: unknown) => {
    ElMessage.error("请求配置失败，请稍后重试");
    return Promise.reject(error);
  },
);

/** 响应拦截器 */
service.interceptors.response.use(
  (response: AxiosResponse) => {
    // 直接返回响应数据
    return response.data;
  },
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      // 处理服务器返回的错误
      if (error.response) {
        const { status, data } = error.response;
        const message =
          (data as { message?: string })?.message || error.message;

        switch (status) {
          case 400:
            ElMessage.error(`请求参数错误：${message}`);
            break;
          case 401:
            ElMessage.error("登录已过期，请重新登录");
            break;
          case 403:
            ElMessage.error("没有权限访问该资源");
            break;
          case 404:
            ElMessage.error("请求的资源不存在");
            break;
          case 500:
            ElMessage.error("服务器内部错误，请稍后重试");
            break;
          default:
            ElMessage.error(`请求失败：${message}`);
        }
      } else if (error.request) {
        // 请求已发出但未收到响应
        ElMessage.error("网络异常，请检查网络连接");
      } else {
        ElMessage.error(`请求配置错误：${error.message}`);
      }
    } else {
      ElMessage.error("未知错误，请稍后重试");
    }

    return Promise.reject(error);
  },
);

export default service;
