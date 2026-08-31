@echo off
title IdeaXShivam Innovation & Mega-Project Intelligence Studio
echo ======================================================================
echo    Starting IdeaXShivam Innovation & Mega-Project Intelligence Studio
echo ======================================================================
echo.
echo Installing dependencies if missing...
call npm install
echo.
echo Launching local server and opening studio...
start http://localhost:3000
node server/index.js
pause
