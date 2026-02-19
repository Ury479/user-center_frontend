# build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# run stage
FROM nginx:1.25-alpine

# 复制构建产物
COPY --from=build /app/dist /usr/share/nginx/html

# 关键：写入 nginx 配置（包含 /api 反代 + SPA 回退）
# 把下面 BACKEND_UPSTREAM 改成你的后端服务公网域名（不带路径）
# 例如：https://user-center-226412-8-xxxxxx.sh.run.tcloudbase.com
RUN printf 'server {\n\
  listen 80;\n\
  server_name _;\n\
  root /usr/share/nginx/html;\n\
  index index.html;\n\
\n\
  # API 反向代理：前端请求 /api/** -> 转发到后端\n\
  location /api/ {\n\
    proxy_pass https://user-center-226412-8-1405130888.sh.run.tcloudbase.com/;\n\
\n\
    # 关键：不要用 $host（会变成前端域名），要用上游域名\n\
    proxy_set_header Host $proxy_host;\n\
\n\
    proxy_set_header X-Real-IP $remote_addr;\n\
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n\
    proxy_set_header X-Forwarded-Proto $scheme;\n\
    proxy_set_header X-Forwarded-Host $host;\n\
\n\
    # HTTPS 上游常见必备（SNI）\n\
    proxy_ssl_server_name on;\n\
\n\
    # 如果后端需要 session/cookie\n\
    proxy_cookie_path / /;\n\
  }\n\
\n\
  # SPA 路由回退\n\
  location / {\n\
    try_files $uri $uri/ /index.html;\n\
  }\n\
}\n' > /etc/nginx/conf.d/default.conf


EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
