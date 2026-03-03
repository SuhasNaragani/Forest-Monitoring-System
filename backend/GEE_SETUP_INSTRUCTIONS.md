# Google Earth Engine Setup for Project: miniproject-477317

## Quick Setup Steps:

### 1. Go to Google Cloud Console
Visit: https://console.cloud.google.com/

### 2. Select Your Project
- Project Name: **Miniproject**
- Project ID: **miniproject-477317**

### 3. Enable Earth Engine API
1. Go to: https://console.cloud.google.com/apis/library/earthengine.googleapis.com?project=miniproject-477317
2. Click "ENABLE"

### 4. Create Service Account
1. Go to: https://console.cloud.google.com/iam-admin/serviceaccounts?project=miniproject-477317
2. Click "+ CREATE SERVICE ACCOUNT"
3. Name: `ecowatch-gee`
4. Click "CREATE AND CONTINUE"
5. Grant role: "Earth Engine Resource Viewer"
6. Click "CONTINUE" then "DONE"

### 5. Create JSON Key
1. Click on the service account you just created
2. Go to "KEYS" tab
3. Click "ADD KEY" → "Create new key"
4. Choose "JSON"
5. Click "CREATE"
6. Save the downloaded file as `gee-service-account.json` in the backend folder

### 6. Register with Earth Engine
1. Go to: https://code.earthengine.google.com/
2. Sign in with: <email>
3. Register your project if prompted

### 7. Restart Backend Server
```bash
cd backend
npm start
```

## Alternative: Use Mock Data (For Testing)
If you don't have GEE access yet, the backend will automatically use mock data for testing.
