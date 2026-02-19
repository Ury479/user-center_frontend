// eslint-disable-next-line @typescript-eslint/no-var-requires
const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: "warning",
  devServer: {
    // 可选：手动指定前端端口为 8081（和 IDEA 的配置一致）
    port: 8081,
    proxy: {
      // 所有以 /api 开头的请求，都代理到后端 8080
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        pathRewrite: { "^/api": "" }, // 去掉 /api 前缀
      },
    },
  },
});
