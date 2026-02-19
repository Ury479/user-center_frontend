<template>
  <div id="userRegisterPage">
    <h2 class="title">用户注册</h2>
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
      <a-form-item
        name="checkPassword"
        label="确认密码"
        :rules="[
          { required: true, message: '请输入确认密码' },
          { min: 8, message: '确认密码不少于 8 位' },
        ]"
      >
        <a-input-password
          v-model:value="form.checkPassword"
          placeholder="请输入密码"
        />
      </a-form-item>
      <a-form-item
        name="planetCode"
        label="编号"
        :rules="[{ required: true, message: '请输入编号' }]"
      >
        <a-input v-model:value="form.planetCode" placeholder="请输入编号" />
      </a-form-item>
      <a-form-item :wrapper-col="{ offset: 4, span: 20 }">
        <a-button type="primary" html-type="submit">注册</a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive } from "vue";
import { useRouter } from "vue-router";
import { message } from "ant-design-vue";
// TODO: 根据你实际的 API 文件路径调整这一行
import { userRegister } from "@/user";

const router = useRouter();

/**
 * Form data structure
 */
interface FormState {
  userAccount: string;
  userPassword: string;
  checkPassword: string;
  planetCode: string;
}

export default defineComponent({
  name: "UserRegisterPage",
  setup() {
    // create router instance
    const router = useRouter();

    // reactive form object
    const form = reactive<FormState>({
      userAccount: "",
      userPassword: "",
      checkPassword: "",
      planetCode: "",
    });

    /**
     * Handle form submit
     */
    const handleSubmit = async () => {
      try {
        // send form data to backend
        const id = await userRegister(form);

        if (typeof id === "number" && id > 0) {
          message.success("注册成功，请登录");
          router.push({ path: "/user/login" });
        } else {
          message.error("注册失败，请检查账号是否已存在");
        }
      } catch (error) {
        console.error("register error", error);
        message.error("注册失败");
      }
    };

    // expose to template
    return {
      form,
      handleSubmit,
    };
  },
});
</script>
