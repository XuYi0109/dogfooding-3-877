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
