@echo off
setlocal
cd /d "%~dp0\.."
set HTTP_PROXY=http://127.0.0.1:7890
set HTTPS_PROXY=http://127.0.0.1:7890
python scripts\pack-weave-series-releases.py %*
exit /b %ERRORLEVEL%
