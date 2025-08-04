<template>
  <!--  控制整体样式-->
  <div id="globalHeader">
    <a-menu v-model:selectedKeys="current" mode="horizontal" :items="items" />
  </div>
  <!--标题栏  -->
  <div class="title-bar">
    <img class="logo" src="../assets/logo.png" alt="logo" />
    <div class="title">鱼皮用户中心项目</div>
  </div>
  <!--展示用户登录状态 -->
  <div class="user-login-status">
    <a-button type="primary" href="/user/login">登录</a-button>
  </div>
</template>
<script lang="ts" setup>
import { h, ref } from "vue";
import { CrownOutlined, HomeOutlined } from "@ant-design/icons-vue";
import { MenuProps } from "ant-design-vue";

const current = ref<string[]>(["home"]);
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
/* 标题栏样式 */
.title-bar {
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
