const express = require('express');
const router = express.Router();
const earthEngine = require('../services/earthEngine');

// Amazon Forest Mock Data - Instant Response
const amazonData = {
  coverage: 5500000, // Amazon forest area in km²
  deforestation: -0.8, // Annual deforestation rate
  ndvi: 0.78, // Healthy vegetation index
  waterLevel: 72.3,
  temperature: 26.5, // Average Amazon temperature
  humidity: 85.2, // High humidity typical of rainforest
  ph: 6.2, // Slightly acidic soil
  pestAffected: 8.7
};

// Get forest metrics - Amazon specific
router.get('/metrics', (req, res) => {
  res.json(amazonData);
});

// Get deforestation zones - Amazon regions
router.get('/deforestation', (req, res) => {
  const zones = [
    { id: 1, lat: -3.4653, lng: -62.2159, severity: 'critical', area: 45.2, year: 2024, location: 'Rondônia' },
    { id: 2, lat: -3.1190, lng: -60.0217, severity: 'high', area: 32.7, year: 2024, location: 'Amazonas' },
    { id: 3, lat: -2.9180, lng: -59.9542, severity: 'moderate', area: 18.5, year: 2024, location: 'Pará' },
    { id: 4, lat: -3.6, lng: -61.8, severity: 'high', area: 28.3, year: 2024, location: 'Acre' }
  ];
  
  res.json({ zones, totalLoss: 124.7 });
});

// Get NDVI data - Amazon vegetation health
router.get('/ndvi', (req, res) => {
  const ndviData = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    value: 0.70 + Math.sin(i * 0.2) * 0.08 + Math.random() * 0.05 // Amazon typical NDVI range
  }));
  
  res.json({ data: ndviData });
});

// Get satellite layer tiles - Real GEE data
router.get('/layers/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const bounds = [-62.5, -3.5, -60.0, -2.0]; // Amazon region
    const endDate = new Date().toISOString().split('T')[0];
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    let layerData;
    switch (type) {
      case 'ndvi':
        layerData = await earthEngine.getNDVI(bounds, startDate, endDate);
        break;
      case 'temperature':
        layerData = await earthEngine.getLandSurfaceTemperature(bounds, startDate, endDate);
        break;
      case 'deforestation':
        layerData = await earthEngine.getDeforestation(bounds, startDate, endDate);
        break;
      case 'firerisk':
        layerData = await earthEngine.getFireRisk(bounds, startDate, endDate);
        break;
      default:
        return res.status(400).json({ error: 'Invalid layer type' });
    }

    console.log(`Layer ${type} data:`, layerData);
    res.json(layerData);
  } catch (error) {
    console.error('Layer Error:', error);
    res.status(500).json({ error: 'Failed to fetch layer data', message: error.message });
  }
});

// Get comprehensive forest data - Amazon specific
router.get('/comprehensive', (req, res) => {
  res.json({
    ndvi: 0.78,
    temperature: 26.5,
    deforestation: 124.7,
    evi: 0.73,
    canopyCover: 78,
    biomass: 265,
    carbonStock: 1988,
    fireRisk: 23,
    humidity: 85.2,
    soilMoisture: 68.4,
    precipitation: 2300, // mm/year typical for Amazon
    biodiversityIndex: 0.89
  });
});

module.exports = router;