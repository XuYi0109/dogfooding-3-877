# Docker 容器化部署指南

## 项目概述

员工管理系统 - 前后端分离全栈应用容器化部署方案

| 组件 | 技术栈 | 容器端口 |
|------|--------|----------|
| 前端 | React 18 + TypeScript + Vite + Nginx | 80 |
| 后端 | Spring Boot 3 + Java 17 + Maven | 8080 |

---

## 目录结构

```
.
├── backend/
│   ├── Dockerfile                    # 后端多阶段构建文件
│   ├── pom.xml                       # Maven 配置
│   └── src/
│       └── main/
│           └── resources/
│               ├── application.yml       # 默认配置
│               └── application-prod.yml  # 生产环境配置
├── frontend/
│   ├── Dockerfile                    # 前端多阶段构建文件
│   ├── nginx.conf                    # Nginx 配置文件
│   ├── package.json
│   └── src/
├── docker-compose.yml                # 生产环境编排
├── docker-compose.override.yml       # 开发环境覆盖配置
├── .dockerignore                     # Docker 构建忽略文件
└── DEPLOY.md                         # 本部署文档
```

---

## 快速开始

### 前置要求

- Docker Engine 20.10+
- Docker Compose 2.0+

### 一键部署

```bash
# 1. 克隆项目后进入根目录
cd employee-management

# 2. 构建并启动所有服务
docker-compose up -d --build

# 3. 查看服务状态
docker-compose ps

# 4. 查看日志
docker-compose logs -f
```

### 访问应用

| 服务 | 地址 | 说明 |
|------|------|------|
| 前端页面 | http://localhost | 员工管理系统 UI |
| 后端 API | http://localhost:8080/api | RESTful API |
| 健康检查 | http://localhost/health | 前端健康状态 |
| Actuator | http://localhost:8080/actuator/health | 后端健康状态 |

---

## 常用命令

### 构建命令

```bash
# 构建所有服务
docker-compose build

# 构建指定服务
docker-compose build backend
docker-compose build frontend

# 无缓存构建
docker-compose build --no-cache
```

### 运行命令

```bash
# 后台启动
docker-compose up -d

# 前台启动 (查看实时日志)
docker-compose up

# 启动指定服务
docker-compose up -d backend

# 重启服务
docker-compose restart
```

### 停止与清理

```bash
# 停止服务
docker-compose stop

# 停止并删除容器
docker-compose down

# 停止并删除容器、网络、卷
docker-compose down -v

# 删除所有未使用的镜像、容器、网络
docker system prune -a
```

### 日志与调试

```bash
# 查看所有日志
docker-compose logs

# 实时跟踪日志
docker-compose logs -f

# 查看指定服务日志
docker-compose logs -f backend

# 进入容器内部
docker exec -it employee-backend sh
docker exec -it employee-frontend sh
```

---

## 开发环境

### 使用开发配置

```bash
# 开发模式启动 (使用 docker-compose.override.yml)
docker-compose -f docker-compose.yml -f docker-compose.override.yml up -d

# 或者简写 (Docker Compose 自动读取 override 文件)
docker-compose up -d
```

### 开发特性

- **后端**: 支持远程调试 (端口 5005)
- **前端**: 热更新 (端口 3000)
- **日志**: 详细日志输出

---

## 生产环境优化

### 1. 镜像优化

```bash
# 查看镜像大小
docker images | grep employee-management

# 后端多阶段构建结果 (~180MB)
# 前端多阶段构建结果 (~25MB)
```

### 2. 资源限制

已在 `docker-compose.yml` 中配置：

| 服务 | CPU 限制 | 内存限制 |
|------|----------|----------|
| backend | 1.0 | 512MB |
| frontend | 0.5 | 128MB |

### 3. 健康检查

- **后端**: 每 30s 检查 `/actuator/health`
- **前端**: 每 30s 检查 `/health`

### 4. 重启策略

- `unless-stopped`: 容器异常退出时自动重启

---

## 故障排查

### 容器无法启动

```bash
# 查看详细日志
docker-compose logs --tail=100 backend

# 检查端口占用
netstat -tlnp | grep 8080
netstat -tlnp | grep 80

# 查看容器状态
docker ps -a
docker inspect employee-backend
```

### 网络问题

```bash
# 查看网络
docker network ls
docker network inspect employee-network

# 测试容器间通信
docker exec -it employee-frontend ping backend
```

### 构建失败

```bash
# 清理构建缓存
docker-compose build --no-cache

# 检查 Dockerfile 语法
docker build -f backend/Dockerfile ./backend
```

---

## 高级配置

### 环境变量

创建 `.env` 文件：

```env
# 后端配置
BACKEND_PORT=8080
JAVA_OPTS=-Xmx512m

# 前端配置
FRONTEND_PORT=80

# 镜像标签
IMAGE_TAG=latest
```

### 扩展 Compose 文件

```bash
# 生产环境
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# 测试环境
docker-compose -f docker-compose.yml -f docker-compose.test.yml up -d
```

---

## 安全建议

1. **使用非 root 用户运行容器** (已配置)
2. **定期更新基础镜像**
3. **使用私有镜像仓库**
4. **启用 Docker Content Trust**
5. **配置防火墙规则**

---

## 更新与回滚

### 更新应用

```bash
# 拉取最新代码后重新构建
docker-compose down
docker-compose up -d --build
```

### 版本回滚

```bash
# 使用指定版本镜像
docker-compose down
docker tag employee-management/backend:backup employee-management/backend:latest
docker-compose up -d
```

---

## 参考文档

- [Docker 官方文档](https://docs.docker.com/)
- [Docker Compose 官方文档](https://docs.docker.com/compose/)
- [Spring Boot Docker 指南](https://spring.io/guides/topicals/spring-boot-docker/)
- [Nginx Docker 镜像](https://hub.docker.com/_/nginx)
