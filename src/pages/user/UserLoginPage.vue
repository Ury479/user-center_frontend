<template>
  <div id="userLoginPage">
    <h2 class="title">用户登录</h2>
    <a-form
      style="max-width: 480px; margin: 0 auto"
      label-align="left"
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 20 }"
      :model="form"
      @finish="handleSubmit"
    >
      <a-form-item
        name="userAccount"
        label="账号"
        :rules="[{ required: true, message: '请输入账号' }]"
      >
        <a-input v-model:value="form.userAccount" placeholder="请输入账号" />
      </a-form-item>
      <a-form-item
        name="userPassword"
        label="密码"
        :rules="[
          { required: true, message: '请输入密码' },
          { min: 8, message: '密码不少于 8 位' },
        ]"
      >
        <a-input-password
          v-model:value="form.userPassword"
          placeholder="请输入密码"
        />
      </a-form-item>
      <a-form-item :wrapper-col="{ offset: 4, span: 20 }">
        <a-button type="primary" html-type="submit">登录</a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { userLogin } from "@/user";
import { useLoginUserStore } from "@/store/userLoginStore";

interface FormState {
  userAccount: string;
  userPassword: string;
}

const form = reactive<FormState>({
  userAccount: "",
  userPassword: "",
});

const router = useRouter();
const loginUserStore = useLoginUserStore();

const handleSubmit = async () => {
  const res = await userLogin(form);
  if (res?.data?.code === 0 && res?.data?.data) {
    if (typeof (loginUserStore as any).fetchLoginUser === "function") {
      await (loginUserStore as any).fetchLoginUser();
    } else if (typeof (loginUserStore as any).setLoginUser === "function") {
      (loginUserStore as any).setLoginUser(res.data.data);
    }
    message.success("登录成功");
    router.push({ path: "/", replace: true });
  } else {
    message.error(res?.data?.message || "登录失败");
  }
};
</script>

<style scoped>
#userLoginPage {
  margin: 0 auto;
  text-align: center;
  margin-bottom: 16px;
}
</style>
