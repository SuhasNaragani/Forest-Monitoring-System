@echo off
echo Testing Backend API Endpoints...
echo.

echo Testing /api/forest/metrics...
curl http://localhost:5000/api/forest/metrics
echo.
echo.

echo Testing /api/forest/ndvi...
curl http://localhost:5000/api/forest/ndvi
echo.
echo.

echo Testing /api/gee/anomalies...
curl http://localhost:5000/api/gee/anomalies
echo.
echo.

echo All tests completed!
pause
