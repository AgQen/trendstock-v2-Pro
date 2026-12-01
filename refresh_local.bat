@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" goto missing
set PYTHONIOENCODING=utf-8
set "PY=.venv\Scripts\python.exe"
"%PY%" -m collectors.market_cycle || goto fail
"%PY%" -m collectors.run_all || goto fail
"%PY%" -m collectors.verify_predictions || goto fail
if not defined ANTHROPIC_API_KEY goto ratings
"%PY%" -m llm.run || goto fail
:ratings
"%PY%" -m collectors.rerate || goto fail
"%PY%" -m collectors.export_web || goto fail
echo Refresh complete. No Git push performed.
pause
exit /b 0
:missing
echo Run install.bat first.
pause
exit /b 1
:fail
echo Refresh stopped. Review the error above.
pause
exit /b 1
