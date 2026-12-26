@echo off
setlocal
cd /d "%~dp0"
docker info >nul 2>&1
if errorlevel 1 (
    echo Memulai Docker Desktop...
    if exist "%LOCALAPPDATA%\Programs\DockerDesktop\Docker Desktop.exe" (
        start "" "%LOCALAPPDATA%\Programs\DockerDesktop\Docker Desktop.exe"
    ) else (
        docker desktop start
    )
)
for /L %%i in (1,1,60) do (
    docker info >nul 2>&1 && goto ready
    timeout /t 2 /nobreak >nul
)
echo Docker belum siap. Periksa pesan di Docker Desktop.
goto failed
:ready
docker compose up -d || goto failed
for /L %%i in (1,1,40) do (
    curl.exe -fsS --max-time 3 http://127.0.0.1:8088/up >nul 2>&1 && goto migrate
    timeout /t 2 /nobreak >nul
)
echo Aplikasi belum siap. Periksa docker compose logs app
goto failed
:migrate
docker compose exec -T app php artisan migrate --force || goto failed
for /L %%i in (1,1,30) do (
    curl.exe -fsS --max-time 4 http://127.0.0.1:8088/staf >nul 2>&1 && goto open
    timeout /t 2 /nobreak >nul
)
docker compose ps
echo Halaman staf belum tersedia.
:failed
pause
exit /b 1
:open
start "" "http://127.0.0.1:8088/"
start "" "http://127.0.0.1:8088/staf"
