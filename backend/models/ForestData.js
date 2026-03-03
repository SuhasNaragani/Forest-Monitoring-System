const mongoose = require('mongoose');

const ForestDataSchema = new mongoose.Schema({
  region: {
    type: String,
    required: true
  },
  coordinates: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  metrics: {
    ndvi: Number,
    ndwi: Number,
    lst: Number,
    coverage: Number,
    deforestation: Number
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'low'
  }
});

module.exports = mongoose.model('ForestData', ForestDataSchema);