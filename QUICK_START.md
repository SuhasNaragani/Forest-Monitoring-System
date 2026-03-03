# 🚀 Quick Start Guide - EcoWatch

## ✅ Fixed Issues
- ✅ Forest Health tab now displays all metrics
- ✅ Climate tab shows temperature, humidity, and weather data
- ✅ Analysis tab displays charts and predictions
- ✅ All tabs have fallback data if backend is unavailable

## 🏃 Running the Application

### Option 1: Use the Run Script (Easiest)
```bash
run.bat
```
This will start both backend and frontend automatically.

### Option 2: Manual Start

#### Terminal 1 - Backend:
```bash
cd backend
npm start
```
Backend will run on: http://localhost:5000

#### Terminal 2 - Frontend:
```bash
cd frontend
npm start
```
Frontend will run on: http://localhost:3000

## 🧪 Testing the Fix

1. **Open the application:** http://localhost:3000

2. **Navigate through tabs:**
   - Click "Overview" - Should show dashboard with metrics
   - Click "Forest Health" - Should show forest coverage, NDVI, pest data
   - Click "Climate" - Should show temperature, humidity, charts
   - Click "Analysis" - Should show NDVI analysis, AI predictions

3. **Verify data is displaying:**
   - All animated counters should show numbers
   - Charts should render with data
   - No empty sections

## 📊 What You Should See

### Forest Health Tab:
```
🌲 Forest Coverage: 2847.5 km²
🌿 NDVI Health: 0.72
🦠 Pest Affected: 12.3%
💧 Water Level: 68.4%
🧪 Soil pH: 6.8
💨 Humidity: 76.2%
```

### Climate Tab:
```
🌡️ Temperature: 24.8°C
💨 Humidity: 76.2%
🧪 Soil pH: 6.8
🔥 Fire Risk: 15.3%
+ Temperature Trends Chart
+ Precipitation Data Chart
+ Climate Alerts
```

### Analysis Tab:
```
📊 NDVI Analysis Chart
🤖 AI Predictions
📈 Comparative Analysis
🔍 Threat Analysis
🌱 Conservation Impact
```

## 🔧 Troubleshooting

### If tabs are still empty:

1. **Check if backend is running:**
   ```bash
   curl http://localhost:5000/api/forest/metrics
   ```
   Should return JSON data.

2. **Check browser console (F12):**
   - Look for any red error messages
   - Check Network tab for failed requests

3. **Restart both servers:**
   - Stop both backend and frontend (Ctrl+C)
   - Start them again

4. **Clear browser cache:**
   - Press Ctrl+Shift+Delete
   - Clear cached images and files
   - Refresh page (Ctrl+F5)

### Common Issues:

**Port already in use:**
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Dependencies missing:**
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

## 🎯 Key Features Working

✅ Real-time forest metrics
✅ Animated counters
✅ Interactive charts (Recharts)
✅ 3D Earth visualization
✅ Advanced map with layers
✅ Climate data visualization
✅ Forest health analysis
✅ AI predictions
✅ Threat analysis
✅ Conservation impact metrics

## 📝 Notes

- Data is fetched every 30 seconds automatically
- Fallback data is used if backend is unavailable
- Google Earth Engine integration works when configured
- All tabs are now fully functional with data

## 🆘 Still Having Issues?

Check the detailed fix summary:
```bash
FIX_SUMMARY.md
```

Or test backend endpoints:
```bash
test-backend.bat
```
