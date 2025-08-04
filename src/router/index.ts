import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import AboutView from "@/views/AboutView.vue";

// 如果你有用户模块（例如：登录、注册页面），可以继续扩展
import UserLoginPage from "@/pages/user/UserLoginPage.vue";
import UserRegisterPage from "@/pages/user/UserRegisterPage.vue";
import UserManagePage from "@/pages/admin/UserManagePage.vue";

// 定义路由规则
const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "Home",
    component: HomeView,
  },
  {
    path: "/about",
    name: "About",
    component: AboutView,
  },
  // {
  //   path: "/user/login",
  //   name: "UserLogin",
  //   component: UserLoginPage,
  // },
  // {
  //   path: "/user/register",
  //   name: "UserRegister",
  //   component: UserRegisterPage,
  // },
  // {
  //   path: "/admin/user-manage",
  //   name: "UserManage",
  //   component: UserManagePage,
  // },
  // {
  //   path: "/:pathMatch(.*)*",
  //   name: "NotFound",
  //   component: () => import("@/components/NotFound.vue"),
  // },
];

// 创建路由实例
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
