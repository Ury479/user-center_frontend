<template>
  <div id="app">
    <BasicLayout />
  </div>
  <div></div>
</template>

<style lang="scss"></style>

<script setup lang="ts">
import BasicLayout from "@/layouts/BasicLayout.vue";
import { useLoginUserStore } from "@/store/userLoginStore";

// 远程获取数据代码
const loginUserStore = useLoginUserStore();
loginUserStore.fetchLoginUser();
</script>
