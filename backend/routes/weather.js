const express = require('express');
const router = express.Router();

// Amazon Weather Data - Instant Response
router.get('/:lat/:lng', (req, res) => {
  const { lat, lng } = req.params;
  
  // Amazon typical weather patterns
  const amazonWeather = {
    temperature: 26.5 + (Math.random() - 0.5) * 4, // 24-29°C typical range
    humidity: 85.2 + (Math.random() - 0.5) * 10, // 80-90% typical range
    rainfall: Math.random() * 15, // Variable rainfall
    windSpeed: 2.5 + Math.random() * 3, // Light winds typical
    pressure: 1013 + (Math.random() - 0.5) * 10,
    visibility: 8 + Math.random() * 2,
    uvIndex: 8 + Math.random() * 3,
    coordinates: { lat: parseFloat(lat), lng: parseFloat(lng) },
    region: getAmazonRegion(parseFloat(lat), parseFloat(lng))
  };

  res.json(amazonWeather);
});

// Determine Amazon region based on coordinates
function getAmazonRegion(lat, lng) {
  if (lat > -2.5 && lng > -61) return 'Amazonas';
  if (lat < -3.5 && lng < -62) return 'Rondônia';
  if (lat < -4 && lng > -62) return 'Acre';
  if (lat > -3 && lng < -60) return 'Pará';
  return 'Amazon Basin';
}

module.exports = router;