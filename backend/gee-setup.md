# Google Earth Engine Setup Guide

## Prerequisites
1. Google Cloud Platform account
2. Google Earth Engine access (apply at https://earthengine.google.com/)

## Setup Steps

### 1. Create Google Cloud Project
```bash
# Install Google Cloud SDK
# Visit: https://cloud.google.com/sdk/docs/install

# Create new project
gcloud projects create ecowatch-gee-project

# Set project
gcloud config set project ecowatch-gee-project
```

### 2. Enable APIs
```bash
# Enable Earth Engine API
gcloud services enable earthengine.googleapis.com

# Enable other required APIs
gcloud services enable compute.googleapis.com
gcloud services enable storage.googleapis.com
```

### 3. Create Service Account
```bash
# Create service account
gcloud iam service-accounts create ecowatch-gee-sa \
    --description="EcoWatch GEE Service Account" \
    --display-name="EcoWatch GEE"

# Create and download key
gcloud iam service-accounts keys create gee-service-account.json \
    --iam-account=ecowatch-gee-sa@ecowatch-gee-project.iam.gserviceaccount.com
```

### 4. Grant Permissions
```bash
# Grant Earth Engine permissions
gcloud projects add-iam-policy-binding ecowatch-gee-project \
    --member="serviceAccount:ecowatch-gee-sa@ecowatch-gee-project.iam.gserviceaccount.com" \
    --role="roles/earthengine.viewer"
```

### 5. Register Service Account with Earth Engine
1. Go to https://code.earthengine.google.com/
2. Click on "Assets" tab
3. Click "NEW" → "Cloud Project"
4. Enter your project ID: `ecowatch-gee-project`
5. Register the service account email

### 6. Backend Configuration
1. Place `gee-service-account.json` in backend root directory
2. Update `.env` file:
```
GEE_SERVICE_ACCOUNT_KEY=./gee-service-account.json
```

### 7. Test Connection
```bash
cd backend
npm install
node -e "
const ee = require('./services/earthEngine');
ee.initialize().then(() => console.log('GEE Connected!')).catch(console.error);
"
```

## Available Datasets

### Sentinel-2 (High Resolution)
- **Collection**: `COPERNICUS/S2_SR`
- **Bands**: B2 (Blue), B3 (Green), B4 (Red), B8 (NIR)
- **Resolution**: 10-20m
- **Use**: NDVI, RGB imagery

### MODIS (Global Coverage)
- **Collection**: `MODIS/061/MOD11A1`
- **Bands**: LST_Day_1km, LST_Night_1km
- **Resolution**: 1km
- **Use**: Land Surface Temperature

### Hansen Global Forest Change
- **Collection**: `UMD/hansen/global_forest_change_2022_v1_10`
- **Bands**: loss, gain, lossyear
- **Use**: Deforestation analysis

### Landsat 8
- **Collection**: `LANDSAT/LC08/C02/T1_L2`
- **Bands**: SR_B1-B7
- **Resolution**: 30m
- **Use**: Long-term analysis

## API Endpoints Created

- `GET /api/forest/metrics` - Real-time forest metrics
- `GET /api/forest/ndvi` - NDVI time series data
- `GET /api/forest/layers/:type` - Satellite layer tiles
- `GET /api/gee/satellite/:region` - Regional analysis

## Troubleshooting

**Authentication Error**: Ensure service account has proper permissions
**Quota Exceeded**: Check GEE usage limits in Google Cloud Console
**Tile Loading Issues**: Verify map tile URLs are accessible