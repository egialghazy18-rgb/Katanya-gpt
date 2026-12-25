@echo off
setlocal
cd /d "%~dp0"
set VIDEO=02_garut_1941
set REMOTION_LOOK=full

echo ======================================================
echo KATANYA - GARUT 1941 | FULL LIGHTING | FULL HD | 60 FPS
echo ======================================================

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22 is required. Install it from https://nodejs.org/
  pause
  exit /b 1
)

if not exist node_modules\remotion (
  echo Installing pinned dependencies...
  call npm install --no-audit --no-fund
  if errorlevel 1 goto :failed
)

echo.
echo [1/4] Static preflight...
call npm run preflight
if errorlevel 1 goto :failed

echo.
echo [2/4] TypeScript check...
call npm run typecheck
if errorlevel 1 goto :failed

echo.
echo [3/4] Animated Shorts Kit framing and logic gates...
call npm run gates
if errorlevel 1 goto :failed

echo.
echo [4/4] Full lighting render: 1080x1920 at 60 fps...
call npm run render:full
if errorlevel 1 goto :failed

echo.
echo RENDER COMPLETE: out\KATANYA_Garut_1941_FULLHD_60FPS.mp4
start "" "%~dp0out"
pause
exit /b 0

:failed
echo.
echo BUILD STOPPED. Please send this complete terminal output for diagnosis.
pause
exit /b 1
