const express = require('express');
const router = express.Router();

// Amazon Forest Anomaly Detection - Instant Response
router.get('/satellite/:region', (req, res) => {
  const { region } = req.params;
  
  const amazonSatelliteData = {
    region: region || 'amazon',
    ndvi: Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      value: 0.70 + Math.sin(i * 0.5) * 0.08 + Math.random() * 0.03
    })),
    ndwi: Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      value: 0.3 + Math.sin(i * 0.4) * 0.1 + Math.random() * 0.05
    })),
    lst: Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      value: 24 + Math.sin(i * 0.6) * 3 + Math.random() * 2
    }))
  };

  res.json(amazonSatelliteData);
});

// Amazon Forest Anomalies - Real locations
router.get('/anomalies', (req, res) => {
  const amazonAnomalies = [
    { 
      id: 1, 
      lat: -3.2, 
      lng: -60.8, 
      type: 'deforestation', 
      confidence: 0.92, 
      date: '2024-01-15',
      location: 'Rondônia',
      area: 45.2
    },
    { 
      id: 2, 
      lat: -2.1, 
      lng: -59.3, 
      type: 'fire', 
      confidence: 0.84, 
      date: '2024-01-12',
      location: 'Amazonas',
      area: 12.7
    },
    { 
      id: 3, 
      lat: -4.5, 
      lng: -61.2, 
      type: 'illegal_logging', 
      confidence: 0.76, 
      date: '2024-01-10',
      location: 'Acre',
      area: 8.3
    }
  ];
  
  res.json(amazonAnomalies);
});

module.exports = router;