@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0" || exit /b 1
set "PATH=%PATH%;C:\Work\tools"

echo === Синхронизирую ветку с GitHub ===
git pull --ff-only
if errorlevel 1 (
  echo Синхронизация прервалась. Проверь сообщение Git выше.
  pause
  exit /b 1
)

echo === Обновляю индекс пака ===
packwiz refresh
if errorlevel 1 (
  echo Ошибка Packwiz. Публикация прервана.
  pause
  exit /b 1
)

echo === Отправляю на GitHub ===
git add -A
if errorlevel 1 goto :git_error

git diff --cached --quiet
if errorlevel 2 goto :git_error
if errorlevel 1 (
  git commit -m "Update pack %date% %time%"
  if errorlevel 1 goto :git_error
)

git push
if errorlevel 1 goto :git_error

echo.
echo Готово. Клиенты и сервер подтянут изменения при следующем запуске.
pause
exit /b 0

:git_error
echo.
echo Публикация прервалась. Проверь сообщение Git выше.
pause
exit /b 1
