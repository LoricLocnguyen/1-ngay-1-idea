@echo off
setlocal
cd /d "%~dp0"

if not exist "node_modules" (
  echo [1 Ngay 1 Idea] Dang cai dat thu vien lan dau...
  call npm ci
  if errorlevel 1 exit /b 1
)

if not exist ".next\BUILD_ID" (
  echo [1 Ngay 1 Idea] Dang build ung dung...
  call npm run build
  if errorlevel 1 exit /b 1
)

echo [1 Ngay 1 Idea] Dang mo trinh duyet tai http://localhost:3030 ...
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:3030"

echo [1 Ngay 1 Idea] Dang khoi dong server tai http://localhost:3030 ...
call npm start
