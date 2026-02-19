import { defineStore } from "pinia";
import { ref } from "vue";
import { getCurrentUser } from "@/user";

// 定义类型接口，保证类型安全
export interface CurrentUser {
  id?: number;
  userAccount?: string;
  username?: string;
  avatarUrl?: string;
  userRole?: number;
  createTime?: string;
}

// 默认未登录用户
const defaultUser: CurrentUser = {
  id: 0,
  username: "未登录",
  userAccount: "",
  avatarUrl: "",
  userRole: 0,
  createTime: "",
};

//AI 优化
export const useLoginUserStore = defineStore("loginUser", () => {
  // loginUser 保证从不为 undefined
  const loginUser = ref<CurrentUser>(defaultUser);

  /**
   * 请求当前登录用户
   * axios 已经由 request.ts 解包，返回的就是 User 对象
   */
  async function fetchLoginUser() {
    try {
      // ⭐ 强制把 getCurrentUser() 的返回值视为 CurrentUser
      const user = (await getCurrentUser()) as unknown as CurrentUser;

      if (user && user.id && user.id > 0) {
        loginUser.value = user;
      } else {
        loginUser.value = defaultUser;
      }
    } catch (e) {
      console.error("fetchLoginUser error", e);
      loginUser.value = defaultUser;
    }
  }

  // 设置登录用户
  function setLoginUser(newLoginUser: CurrentUser) {
    loginUser.value = newLoginUser;
  }

  // 返回fetchLoginUser
  return {
    loginUser,
    setLoginUser,
    fetchLoginUser,
  };
});
