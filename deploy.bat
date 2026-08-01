@echo off 
echo ======================================== 
echo    DEPLOYMENT SCRIPT STARTING... 
echo ======================================== 
echo. 
echo [1/3] Checking for Node.js... 
node --version 2>nul 
if errorlevel 1 ( 
    echo ERROR: Node.js not found! 
    echo Please install Node.js from nodejs.org 
    pause 
    exit /b 1 
) 
echo. 
echo [2/3] Starting web server on port 8000... 
echo. 
echo Your application will be available at: 
echo http://localhost:8000 
echo. 
echo [3/3] Server is running. Press CTRL+C to stop. 
echo ======================================== 
node server.js 
