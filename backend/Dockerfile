# ============================================
# 后端 Dockerfile - Maven 多阶段构建
# 技术栈: Spring Boot 3 + Java 17 + Maven
# ============================================

# --------------------------------------------
# 阶段一: 构建阶段 (Build Stage)
# --------------------------------------------
FROM maven:3.9-eclipse-temurin-17-alpine AS builder

WORKDIR /app

# 复制项目文件
COPY pom.xml .
COPY src ./src

# 构建应用 (跳过测试加速构建)
RUN mvn clean package -DskipTests -B

# --------------------------------------------
# 阶段二: 生产运行阶段 (Production Stage)
# 使用 JRE 精简镜像，减少最终镜像体积
# --------------------------------------------
FROM eclipse-temurin:17-jre-alpine

# 维护者信息
LABEL maintainer="Employee Management System"
LABEL description="Backend - Spring Boot 3 + Java 17"

# 安装必要的工具
RUN apk add --no-cache curl

# 创建非 root 用户运行应用 (安全最佳实践)
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# 设置工作目录
WORKDIR /app

# 从构建阶段复制生成的 JAR 文件
COPY --from=builder /app/target/*.jar app.jar

# 更改文件所有者
RUN chown -R appuser:appgroup /app

# 切换到非 root 用户
USER appuser

# 暴露端口
EXPOSE 8080

# JVM 参数优化
ENV JAVA_OPTS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0 -XX:InitialRAMPercentage=50.0 -Djava.security.egd=file:/dev/./urandom"
ENV SPRING_PROFILES_ACTIVE=prod

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=60s --retries=3 \
    CMD curl -f http://localhost:8080/actuator/health || exit 1

# 启动应用
ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar app.jar"]
