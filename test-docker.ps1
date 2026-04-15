# Test Docker deployment script

Write-Host "=== Docker Version ===" -ForegroundColor Cyan
docker --version
docker-compose --version

Write-Host "`n=== Docker Images ===" -ForegroundColor Cyan
docker images

Write-Host "`n=== Docker Containers ===" -ForegroundColor Cyan
docker ps -a

Write-Host "`n=== Docker Compose Build ===" -ForegroundColor Cyan
docker-compose up -d --build

Write-Host "`n=== After Build - Containers ===" -ForegroundColor Cyan
docker ps -a
