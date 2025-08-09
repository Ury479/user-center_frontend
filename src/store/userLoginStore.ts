import { defineStore } from "pinia";
import { ref } from "vue";
import { getCurrentUser } from "@/user";

// 定义类型接口，保证类型安全
export interface CurrentUser {
  id?: number;
  userAccount?: string;
  username?: string;
  avatarUrl?: string;
  userRole?: string;
  createTime?: string;
}

//AI 优化
export const useLoginUserStore = defineStore("loginUser", () => {
  // 初始化 loginUser，避免 undefined 报错
  const loginUser = ref<CurrentUser>({
    id: 0,
    username: "未登录",
    userAccount: "",
    avatarUrl: "",
    userRole: "",
    createTime: "",
  });

  // 请求当前登录用户信息
  async function fetchLoginUser() {
    const res = await getCurrentUser();
    if (res.data.code === 0 && res.data.data) {
      loginUser.value = res.data.data;
    } else {
      // 若接口失败，模拟一个默认用户（避免 UI 报错）
      setTimeout(() => {
        loginUser.value = {
          username: "测试用户",
          id: 1,
          userAccount: "test_user",
          avatarUrl: "",
          userRole: "test",
          createTime: "",
        };
      }, 3000);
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
