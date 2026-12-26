@echo off
setlocal EnableExtensions
cd /d "%~dp0"

set "PORT=%~1"
if "%PORT%"=="" if defined OSPHOTO_PORT set "PORT=%OSPHOTO_PORT%"
if "%PORT%"=="" set "PORT=8766"
set "BIND=%OSPHOTO_BIND%"
if "%BIND%"=="" set "BIND=127.0.0.1"

where py >nul 2>&1
if not errorlevel 1 goto :run_py
where python >nul 2>&1
if not errorlevel 1 goto :run_python
echo ERROR: Python 3 not found on PATH.
exit /b 1

:run_py
py -3 -B serve.py --port "%PORT%" --bind "%BIND%"
exit /b %errorlevel%

:run_python
python -B serve.py --port "%PORT%" --bind "%BIND%"
exit /b %errorlevel%
