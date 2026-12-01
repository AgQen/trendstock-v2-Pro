@echo off
setlocal
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" goto deps
where py >nul 2>&1
if errorlevel 1 goto fallback
py -3.11 -m venv .venv
if not errorlevel 1 goto deps
:fallback
python -m venv .venv
if errorlevel 1 goto fail
:deps
".venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 goto fail
".venv\Scripts\python.exe" -m unittest discover -s tests -v
if errorlevel 1 goto fail
echo Installation complete. Run update_cycle.bat, then start_app.bat.
pause
exit /b 0
:fail
echo Installation failed. Install Python 3.11 and check network access.
pause
exit /b 1
