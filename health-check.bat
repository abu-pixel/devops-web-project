@echo off 
echo ======================================== 
echo    SYSTEM HEALTH CHECK 
echo ======================================== 
echo. 
echo [CPU Usage] 
wmic cpu get loadpercentage 
echo. 
echo [Memory Usage] 
wmic os get FreePhysicalMemory,TotalVisibleMemorySize 
echo. 
echo [Disk Space] 
wmic logicaldisk where drivetype=3 get DeviceID,FreeSpace,Size 
echo. 
echo [Running Processes] 
tasklist /NH /FI "MEMUSAGE gt 50000" 
echo. 
echo ======================================== 
echo Press any key to refresh... 
pause > nul 
health-check.bat 
