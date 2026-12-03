@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PATH=%PATH%;C:\Work\tools"

echo === Обновляю индекс пака ===
packwiz refresh
if errorlevel 1 (
  echo Ошибка packwiz refresh. Остановка.
  pause
  exit /b 1
)

echo === Отправляю на GitHub ===
git add -A
git commit -m "Update pack %date% %time%"
git push

echo.
echo Готово. Клиенты и сервер подтянут изменения при следующем запуске (через ~5 минут из-за кеша GitHub).
pause