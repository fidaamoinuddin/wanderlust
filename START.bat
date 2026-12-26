@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js first. & pause & exit /b 1)
node demo-server.mjs --open
pause
