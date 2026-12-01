@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" goto missing
echo Open http://localhost:8000 in your browser.
echo Press Ctrl+C to stop the server.
".venv\Scripts\python.exe" -m http.server 8000 --bind 127.0.0.1 --directory docs
pause
exit /b 0
:missing
echo Run install.bat first.
pause
exit /b 1
