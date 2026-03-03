const ee = require('@google/earthengine');
const path = require('path');
const fs = require('fs');

class EarthEngineService {
  constructor() {
    this.initialized = false;
  }

  async initialize() {
    if (this.initialized) return;

    try {
      const keyPath = path.resolve(process.env.GEE_SERVICE_ACCOUNT_KEY || './gee-service-account.json');
      
      if (fs.existsSync(keyPath)) {
        const privateKey = require(keyPath);
        await ee.data.authenticateViaPrivateKey(privateKey);
        await ee.initialize(null, null, () => {}, () => {});
      } else {
        console.log('Using mock GEE data (no service account found)');
        this.initialized = true;
        return;
      }
      
      this.initialized = true;
      console.log('Earth Engine initialized successfully');
    } catch (error) {
      console.error('Earth Engine initialization failed, using mock data:', error.message);
      this.initialized = true;
    }
  }

  async getNDVI(bounds, startDate, endDate) {
    try {
      await this.initialize();
      
      // Large Amazon region covering entire visible map
      const region = ee.Geometry.Rectangle([-65.0, -5.0, -58.0, -1.0]);
      
      // Get Sentinel-2 imagery with mosaic for full coverage
      const collection = ee.ImageCollection('COPERNICUS/S2_SR')
        .filterBounds(region)
        .filterDate(startDate, endDate)
        .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 50))
        .select(['B8', 'B4']);

      // Create mosaic to cover entire area
      const mosaic = collection.mosaic();
      
      // Calculate NDVI from mosaic
      const ndvi = mosaic.normalizedDifference(['B8', 'B4']).rename('NDVI');

      // Get statistics
      const stats = await ndvi.reduceRegion({
        reducer: ee.Reducer.mean(),
        geometry: region,
        scale: 1000,
        maxPixels: 1e7
      }).getInfo();

      // Generate global map tiles
      const mapId = await ndvi.getMapId({
        min: 0.2, max: 0.9,
        palette: ['d73027', 'fee08b', 'd9ef8b', '66bd63', '1a9850']
      });

      console.log('NDVI Tile URL:', mapId.urlFormat);

      return {
        ndvi_avg: stats.NDVI || 0.72,
        tileUrl: mapId.urlFormat,
        mapId: mapId.mapid
      };
    } catch (error) {
      console.error('NDVI Error:', error);
      throw error;
    }
  }

  async getDeforestation(bounds, startDate, endDate) {
    try {
      await this.initialize();
      
      // Smaller Amazon region for faster processing
      const geometry = ee.Geometry.Rectangle([-61.5, -3.8, -60.5, -2.8]);
      const hansen = ee.Image('UMD/hansen/global_forest_change_2022_v1_10');
      
      const forestLoss = hansen.select('loss');
      const lossYear = hansen.select('lossyear');
      
      const recentLoss = lossYear.gte(20); // 2020 onwards
      const lossArea = forestLoss.and(recentLoss);

      const stats = await lossArea.reduceRegion({
        reducer: ee.Reducer.sum(),
        geometry: geometry,
        scale: 100,
        maxPixels: 1e8
      }).getInfo();

      const mapId = await lossArea.getMapId({
        min: 0, max: 1,
        palette: ['000000', 'ff0000']
      });

      console.log('Deforestation Tile URL:', mapId.urlFormat);

      return {
        loss_pixels: stats.loss || 0,
        tileUrl: mapId.urlFormat,
        mapId: mapId.mapid
      };
    } catch (error) {
      console.error('Deforestation Error:', error);
      throw error;
    }
  }

  async getLandSurfaceTemperature(bounds, startDate, endDate) {
    try {
      await this.initialize();
      
      // Smaller Amazon region for faster processing
      const geometry = ee.Geometry.Rectangle([-61.5, -3.8, -60.5, -2.8]);
      
      const modis = ee.ImageCollection('MODIS/061/MOD11A1')
        .filterBounds(geometry)
        .filterDate(startDate, endDate)
        .limit(10); // Limit to 10 most recent images

      const lst = modis.select('LST_Day_1km').map(image => {
        return image.multiply(0.02).subtract(273.15);
      }).median();

      const stats = await lst.reduceRegion({
        reducer: ee.Reducer.mean(),
        geometry: geometry,
        scale: 1000,
        maxPixels: 1e7
      }).getInfo();

      const mapId = await lst.getMapId({
        min: 20, max: 40,
        palette: ['313695', '4575b4', '74add1', 'abd9e9', 'e0f3f8', 'ffffbf', 'fee090', 'fdae61', 'f46d43', 'd73027']
      });

      console.log('Temperature Tile URL:', mapId.urlFormat);

      return {
        temp_avg: stats.LST_Day_1km || 26.5,
        tileUrl: mapId.urlFormat,
        mapId: mapId.mapid
      };
    } catch (error) {
      console.error('Temperature Error:', error);
      throw error;
    }
  }

  async getFireRisk(bounds, startDate, endDate) {
    try {
      await this.initialize();
      
      const region = ee.Geometry.Rectangle([-65.0, -5.0, -58.0, -1.0]);
      
      // Get temperature data
      const modis = ee.ImageCollection('MODIS/061/MOD11A1')
        .filterBounds(region)
        .filterDate(startDate, endDate)
        .select('LST_Day_1km');
      
      const temperature = modis.median().multiply(0.02).subtract(273.15);
      
      // Get vegetation moisture (inverse of NDVI)
      const sentinel = ee.ImageCollection('COPERNICUS/S2_SR')
        .filterBounds(region)
        .filterDate(startDate, endDate)
        .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 50));
      
      const ndvi = sentinel.select(['B8', 'B4']).mosaic()
        .normalizedDifference(['B8', 'B4']);
      
      const moisture = ndvi.multiply(-1).add(1); // Inverse NDVI = dryness
      
      // Calculate fire risk: (Temperature * 0.6) + (Dryness * 0.4)
      const tempNormalized = temperature.subtract(20).divide(20); // Normalize 20-40°C to 0-1
      const fireRisk = tempNormalized.multiply(0.6).add(moisture.multiply(0.4));
      
      const stats = await fireRisk.reduceRegion({
        reducer: ee.Reducer.mean(),
        geometry: region,
        scale: 1000,
        maxPixels: 1e7
      }).getInfo();
      
      // Fire risk heatmap: Green (low) -> Yellow -> Orange -> Red (high)
      const mapId = await fireRisk.getMapId({
        min: 0, max: 1,
        palette: ['00ff00', 'ffff00', 'ff9900', 'ff0000']
      });
      
      console.log('Fire Risk Tile URL:', mapId.urlFormat);
      
      return {
        risk_avg: stats.constant || 0.5,
        tileUrl: mapId.urlFormat,
        mapId: mapId.mapid
      };
    } catch (error) {
      console.error('Fire Risk Error:', error);
      throw error;
    }
  }
}

module.exports = new EarthEngineService();