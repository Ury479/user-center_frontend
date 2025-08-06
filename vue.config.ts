// eslint-disable-next-line @typescript-eslint/no-var-requires
const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: "warning",
  devServer: {
    proxy: {
      // Proxy API requests to local mock server on port 3000
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
        pathRewrite: {
          "^/user_current": "", // remove /api prefix when forwarding
        },
      },
    },
  },
});
