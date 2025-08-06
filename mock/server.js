const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("mock/db.json");
const middlewares = jsonServer.defaults();

server.use(middlewares);

// ✅ 自定义 /user/current 路由
server.get("/user/current", (req, res) => {
  res.jsonp({
    code: 0,
    data: {
      id: 1,
      username: "ury",
      userAccount: "ury123",
      avatarUrl: "https://example.com/avatar.png",
      userRole: "admin",
      createTime: "2025-08-05T12:00:00Z",
    },
    message: "OK",
  });
});

server.use(router);

// 启动 mock server
server.listen(3000, () => {
  console.log("✅ JSON Server is running at http://localhost:3000");
});
