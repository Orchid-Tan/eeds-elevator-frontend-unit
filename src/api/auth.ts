import service from "@/utils/request";

const api = {
  ssoLogin: "/liftMaintenance/user/unitSso",
};

/** 单点登录请求参数 */
export interface SsoLoginParams {
  /** 认证令牌 */
  token: string;
  /** 登录类型 */
  type: string;
}

/**
 * 单点登录
 * @param params 请求参数，包含 token 和 type
 * @returns      响应数据（经过 request.ts 拦截器已提取 response.data）
 */
export function ssoLogin<T = unknown>(params: SsoLoginParams): Promise<T> {
  // request.ts 响应拦截器已提取 response.data，此处通过类型断言对齐
  return service.get<T>(api.ssoLogin, { params }) as unknown as Promise<T>;
}
