@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" goto missing
set PYTHONIOENCODING=utf-8
".venv\Scripts\python.exe" -m collectors.market_cycle
if errorlevel 1 goto fail
echo Check dashboard dates and data availability.
pause
exit /b 0
:missing
echo Run install.bat first.
pause
exit /b 1
:fail
echo Collection failed. Check connection and try again.
pause
exit /b 1
