<template>
  <div id="globalHeader">
    <!-- 引入栅格布局   -->
    <a-row :wrap="false">
      <a-col flex="200px">
        <!-- 图片和标题       -->
        <div class="title-bar">
          <img class="logo" src="../assets/logo.png" alt="logo" />
          <div class="title">鱼皮用户中心</div>
        </div>
      </a-col>
      <a-col flex="auto">
        <!--内容条  -->
        <a-menu
          v-model:selectedKeys="current"
          mode="horizontal"
          :items="items"
          @click="doMenuClick"
        />
      </a-col>
      <a-col flex="80px">
        <!-- 登录状态条       -->
        <div class="user-login-status">
          <!-- AI 优化部分 -->
          <div v-if="loginUserStore.loginUser?.id">
            {{ loginUserStore.loginUser?.username || "无名" }}
          </div>
          <div v-else>
            <a-button type="primary" href="/user/login">登录</a-button>
          </div>
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script lang="ts" setup>
import { h, onMounted, ref } from "vue";
import { CrownOutlined, HomeOutlined } from "@ant-design/icons-vue";
import { MenuProps } from "ant-design-vue";
import { useRouter } from "vue-router";
import { useLoginUserStore } from "@/store/userLoginStore";
// import * as path from "node:path";
// 引入路由组件
const router = useRouter();
//用户状态更新
const loginUserStore = useLoginUserStore();
//在生命周期中调用方法
onMounted(() => {
  loginUserStore.fetchLoginUser();
});

// 引入 ant design vue 点击事件效果
const doMenuClick = ({ key }: { key: string }) => {
  // 路由跳转
  router.push({
    path: key,
  });
};

const current = ref<string[]>(["home"]);
router.afterEach((to, from, failure) => {
  current.value = [to.path];
});

const items = ref<MenuProps["items"]>([
  {
    key: "/",
    icon: () => h(HomeOutlined),
    label: "主页",
    title: "主页",
  },
  {
    key: "/user/login",
    label: "用户登录",
    title: "用户登录",
  },
  {
    key: "/user/register",
    label: "用户注册",
    title: "用户注册",
  },
  {
    key: "/admin/userManage",
    icon: () => h(CrownOutlined),
    label: "用户管理",
    title: "用户管理",
  },
  {
    key: "others",
    label: h(
      "a",
      { href: "https://www.codefather.cn", target: "_blank" },
      "编程导航"
    ),
    title: "编程导航",
  },
]);
</script>

<style scoped>
.title-bar {
  /* 标题栏样式 */
  display: flex;
  align-items: center;
}

/* 标题样式 */
.title {
  color: black;
  font-size: 18px;
  margin-left: 16px;
}

/* logo 样式 */
.logo {
  height: 48px;
}
</style>
