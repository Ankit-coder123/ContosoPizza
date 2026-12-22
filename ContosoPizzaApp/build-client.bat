@echo off
REM Only needed if you change the Angular code in ClientApp (requires Node.js 20+ from nodejs.org)
cd /d "%~dp0ClientApp"
call npm install
call npx ng build
xcopy /E /Y /I "dist\ClientApp\browser\*" "..\ContosoPizza\wwwroot\"
echo.
echo Done. Restart the ASP.NET Core app to see your changes.
pause
