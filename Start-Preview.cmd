@echo off
cd /d "%~dp0"
echo Opening the local preview server. Keep this window open.
echo Website: http://127.0.0.1:3001
call npm.cmd run dev
