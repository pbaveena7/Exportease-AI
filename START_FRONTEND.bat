@echo off
title ExportEase — Frontend (Vite :5173)
echo ================================================
echo  ExportEase UI — Vite Dev Server on port 5173
echo ================================================
cd /d "%~dp0backend\ExportEase UI (2)\ExportEase UI\ExportEase UI"
call npm run dev -- --strictPort false
pause
