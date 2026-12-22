@echo off
cd /d "%~dp0ContosoPizza"
echo Starting Contoso Pizza (API + Angular app) on http://localhost:5192
echo The first run downloads NuGet packages and creates the database. Press Ctrl+C to stop.
echo.
dotnet run --launch-profile http
pause
