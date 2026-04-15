# 员工管理系统

基于 React + SpringBoot 的员工管理系统

## 项目结构

```
├── backend/          # SpringBoot 后端
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/employee/
│   │   │   │   ├── config/          # 配置类
│   │   │   │   ├── controller/      # 控制器层
│   │   │   │   ├── entity/          # 实体类
│   │   │   │   ├── repository/      # 数据访问层
│   │   │   │   ├── service/         # 业务逻辑层
│   │   │   │   └── EmployeeManagementApplication.java
│   │   │   └── resources/
│   │   │       └── application.yml
│   │   └── test/
│   └── pom.xml
│
└── frontend/         # React 前端
    ├── src/
    │   ├── api/              # API 接口
    │   ├── components/       # 组件
    │   ├── types/            # 类型定义
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    └── vite.config.ts
```

## 快速开始

### 1. 启动后端

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

后端将在 http://localhost:8080 启动

- H2 数据库控制台: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:employeedb`
- API 接口: http://localhost:8080/api/employees

### 2. 启动前端

```bash
cd frontend
npm install
npm run dev
```

前端将在 http://localhost:3000 启动

## 技术栈

### 后端
- Spring Boot 3.2.4
- Spring Data JPA
- H2 Database (内存数据库)
- Lombok
- Java 17

### 前端
- React 18
- TypeScript
- Vite
- Ant Design 5
- Axios
- Day.js

## API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/employees | 获取所有员工 |
| GET | /api/employees/{id} | 获取单个员工 |
| POST | /api/employees | 创建员工 |
| PUT | /api/employees/{id} | 更新员工 |
| DELETE | /api/employees/{id} | 删除员工 |

## Docker 部署

### 目录结构

```
├── docker-compose.yml           # Docker Compose 编排文件
├── backend/
│   ├── Dockerfile              # 后端多阶段构建
│   └── .dockerignore           # Docker 忽略文件
└── frontend/
    ├── Dockerfile              # 前端多阶段构建
    ├── nginx.conf              # Nginx 配置
    └── .dockerignore           # Docker 忽略文件
```

### 构建与部署

#### 方式一：Docker Compose（推荐）

```bash
# 构建并启动所有服务
docker-compose up -d --build

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down

# 停止并删除数据卷
docker-compose down -v
```

#### 方式二：单独构建镜像

```bash
# 构建后端镜像
cd backend
docker build -t employee-backend:1.0.0 .

# 构建前端镜像
cd frontend
docker build -t employee-frontend:1.0.0 .

# 运行后端容器
docker run -d -p 8080:8080 --name backend employee-backend:1.0.0

# 运行前端容器
docker run -d -p 80:80 --name frontend employee-frontend:1.0.0
```

### 访问地址

- 前端应用: http://localhost
- 后端 API: http://localhost:8080/api/employees
- H2 控制台: http://localhost:8080/h2-console

### Docker 镜像说明

#### 前端镜像（多阶段构建）
- **构建阶段**: 使用 `node:20-alpine` 构建 React 应用
- **运行阶段**: 使用 `nginx:alpine` 提供静态文件服务
- **特点**: 镜像体积小，生产环境优化

#### 后端镜像（多阶段构建）
- **构建阶段**: 使用 `maven:3.9-eclipse-temurin-17-alpine` 编译 Java 应用
- **运行阶段**: 使用 `eclipse-temurin:17-jre-alpine` 运行 JAR 包
- **特点**: 依赖缓存优化，非 root 用户运行

### 环境变量

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| SPRING_PROFILES_ACTIVE | docker | Spring 配置环境 |
| JAVA_OPTS | -Xms256m -Xmx512m | JVM 参数 |

### 健康检查

后端服务配置了健康检查，通过 `/actuator/health` 端点监控服务状态。前端服务会在后端健康检查通过后启动。
