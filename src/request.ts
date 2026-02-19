import axios from "axios";
import { message } from "ant-design-vue";

// 1. 从环境变量读取后端地址（Vue CLI 用 process.env）
const BASE_API = process.env.VUE_APP_BASE_API;

// 2. 创建 axios 实例
const myAxios = axios.create({
  baseURL: BASE_API,
  withCredentials: true, // 让 cookie 跟随请求
  timeout: 10000,
});

// Add a request interceptor
// 请求拦截器
myAxios.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器（已优化）
myAxios.interceptors.response.use(
  (response) => {
    console.log("Raw response:", response);
    const res = response.data; // BaseResponse

    /** ---------------------------------------
     * 情况 1：成功返回（code = 0）
     * 直接返回真实业务数据 res.data
     ----------------------------------------*/
    if (res.code === 0) {
      return res.data;
    }

    // 1. Not login (code = 40100)
    if (res.code === 40100) {
      if (
        !response.request?.responseURL?.includes("user/current") &&
        !window.location.pathname.includes("/user/login")
      ) {
        window.location.href = `/user/login?redirect=${window.location.href}`; //修改 await
      }
      return Promise.reject(res);
    }

    /** ---------------------------------------
     * 情况 3：其它业务错误
     * 支持智能提示（40000 / 40301 / 默认）
     ----------------------------------------*/
    switch (res.code) {
      case 40000:
        message.error(res.description || "请求参数有误，请检查输入");
        break;

      case 40301:
        message.error("权限不足，无法执行操作");
        break;

      default:
        message.error(res.description || res.message || "请求失败");
    }

    return Promise.reject(res);
  },

  (error) => {
    console.error("Axios error:", error);
    message.error("网络异常或服务器错误");
    return Promise.reject(error);
  }
);

export default myAxios;
