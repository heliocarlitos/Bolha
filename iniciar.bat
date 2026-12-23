@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Instale primeiro o Node.js LTS: https://nodejs.org & pause & exit /b)
if not exist node_modules\electron\dist call npm install || (pause & exit /b)
call npm start
if errorlevel 1 pause
