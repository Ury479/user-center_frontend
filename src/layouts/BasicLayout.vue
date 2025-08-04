<template>
  <!-- 引入导航栏    -->
  <a-layout id="basicLayout">
    <a-layout-header class="header">
      <GlobalHeader />
    </a-layout-header>
    <a-layout-content class="content">
      <router-view />
    </a-layout-content>
    <a-layout-footer class="footer">
      <!-- 引入编程导航    -->
      <a href="https://www.codefather.cn/" target="_blank">
        编程导航 by 程序员鱼皮
      </a>
    </a-layout-footer>
  </a-layout>
</template>

<script setup lang="ts">
import GlobalHeader from "@/components/GlobalHeader.vue";
</script>

<style scoped lang="scss">
// 修改底部样式
#basicLayout .footer {
  background: #efefef;
  text-align: center;
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 16px;
}

// 样式栏
#basicLayout .content {
  //  背景颜色
  background: linear-gradient(to right, #fefefe, #fff);
  //底部
  margin-bottom: 28px;
  //  保持外边距
  padding: 20px;
}

#basicLayout .header {
  //  外间距
  padding-inline: 20px;
  margin-bottom: 16px;
  //  颜色
  color: #fff;
  background: white;
}
</style>
