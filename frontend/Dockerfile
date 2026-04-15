# ============================================
# 前端 Dockerfile - 多阶段构建 + Nginx 部署
# 技术栈: React + TypeScript + Vite
# ============================================

# --------------------------------------------
# 阶段一: 构建阶段 (Build Stage)
# --------------------------------------------
FROM node:20-alpine AS builder

# 设置工作目录
WORKDIR /app

# 配置 npm 镜像源 (可选，加速国内构建)
RUN npm config set registry https://registry.npmmirror.com

# 先复制依赖配置文件 (利用 Docker 缓存层)
COPY package*.json ./

# 安装依赖
RUN npm ci --only=production=false

# 复制源代码
COPY . .

# 构建生产环境代码
RUN npm run build

# --------------------------------------------
# 阶段二: 生产运行阶段 (Production Stage)
# --------------------------------------------
FROM nginx:alpine

# 维护者信息
LABEL maintainer="Employee Management System"
LABEL description="Frontend - React + Vite + Nginx"

# 安装必要的工具
RUN apk add --no-cache curl

# 复制自定义 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 从构建阶段复制构建产物到 Nginx 目录
COPY --from=builder /app/dist /usr/share/nginx/html

# 创建健康检查文件
RUN echo "healthy" > /usr/share/nginx/html/health

# 暴露端口
EXPOSE 80

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost/health || exit 1

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
