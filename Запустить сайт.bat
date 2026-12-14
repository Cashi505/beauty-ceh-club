@echo off
chcp 65001 >nul
title BEAUTY ЦЕХ CLUB - Локальный просмотр
cd /d "%~dp0"

if not exist "node_modules" (
  echo Устанавливаю зависимости...
  call npm install
  if errorlevel 1 (
    echo Ошибка установки зависимостей.
    pause
    exit /b 1
  )
)

echo Запускаю сайт и открываю браузер...
echo После любых правок страница в браузере обновится сама.
echo Чтобы остановить сервер, просто закройте это окно.
echo.

call npm run dev -- --open --port 5173
if errorlevel 1 (
  echo.
  echo Не удалось запустить сервер.
  pause
)
