import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const metricDetails = {
  ndvi: {
    title: 'NDVI - Normalized Difference Vegetation Index',
    icon: '🌿',
    description: 'NDVI is a standardized index that measures the health and density of vegetation using satellite imagery.',
    howItWorks: 'NDVI uses the difference between near-infrared (which vegetation strongly reflects) and red light (which vegetation absorbs) to quantify vegetation health.',
    formula: 'NDVI = (NIR - Red) / (NIR + Red)',
    ranges: [
      { range: '-1 to 0', meaning: 'Water, snow, clouds', color: 'blue' },
      { range: '0 to 0.2', meaning: 'Barren rock, sand, snow', color: 'gray' },
      { range: '0.2 to 0.5', meaning: 'Sparse vegetation, shrubs', color: 'yellow' },
      { range: '0.5 to 0.7', meaning: 'Moderate vegetation', color: 'lightgreen' },
      { range: '0.7 to 1', meaning: 'Dense healthy vegetation', color: 'darkgreen' }
    ],
    importance: 'NDVI helps monitor forest health, detect deforestation, assess drought conditions, and predict crop yields.',
    applications: ['Forest monitoring', 'Agricultural assessment', 'Climate change studies', 'Drought detection']
  },
  temperature: {
    title: 'Land Surface Temperature (LST)',
    icon: '🌡️',
    description: 'LST measures the temperature of the Earth\'s surface, crucial for understanding climate patterns and ecosystem health.',
    howItWorks: 'Satellites measure thermal infrared radiation emitted from the Earth\'s surface to calculate temperature.',
    ranges: [
      { range: 'Below 10°C', meaning: 'Cold regions, high altitude', color: 'blue' },
      { range: '10-20°C', meaning: 'Temperate zones', color: 'cyan' },
      { range: '20-30°C', meaning: 'Warm tropical regions', color: 'yellow' },
      { range: '30-40°C', meaning: 'Hot arid zones', color: 'orange' },
      { range: 'Above 40°C', meaning: 'Extreme heat zones', color: 'red' }
    ],
    importance: 'LST affects evapotranspiration, plant growth, and fire risk. Rising temperatures indicate climate change impacts.',
    applications: ['Climate monitoring', 'Fire risk assessment', 'Urban heat island studies', 'Agricultural planning']
  },
  deforestation: {
    title: 'Deforestation Rate',
    icon: '📉',
    description: 'Measures the rate of forest loss over time, critical for conservation efforts and climate action.',
    howItWorks: 'Satellite imagery compares forest cover over time to detect changes in tree canopy and land use.',
    ranges: [
      { range: 'Below -5%', meaning: 'Severe deforestation', color: 'darkred' },
      { range: '-5% to -2%', meaning: 'High deforestation', color: 'red' },
      { range: '-2% to 0%', meaning: 'Moderate loss', color: 'orange' },
      { range: '0% to 2%', meaning: 'Stable/slight growth', color: 'yellow' },
      { range: 'Above 2%', meaning: 'Forest recovery', color: 'green' }
    ],
    importance: 'Forests absorb CO₂, produce oxygen, regulate climate, and support biodiversity. Deforestation accelerates climate change.',
    applications: ['Conservation planning', 'Carbon credit monitoring', 'Policy enforcement', 'Biodiversity protection']
  },
  humidity: {
    title: 'Atmospheric Humidity',
    icon: '💨',
    description: 'Measures moisture content in the air, essential for understanding precipitation patterns and forest health.',
    howItWorks: 'Sensors measure water vapor concentration in the atmosphere as a percentage of maximum capacity.',
    ranges: [
      { range: 'Below 30%', meaning: 'Very dry, fire risk', color: 'red' },
      { range: '30-50%', meaning: 'Dry conditions', color: 'orange' },
      { range: '50-70%', meaning: 'Comfortable range', color: 'yellow' },
      { range: '70-85%', meaning: 'Humid, good for forests', color: 'lightgreen' },
      { range: 'Above 85%', meaning: 'Very humid, rain likely', color: 'blue' }
    ],
    importance: 'Humidity affects plant transpiration, fire risk, and precipitation patterns. Low humidity increases wildfire danger.',
    applications: ['Fire risk prediction', 'Drought monitoring', 'Agricultural planning', 'Weather forecasting']
  },
  ph: {
    title: 'Soil pH Level',
    icon: '🧪',
    description: 'Measures soil acidity or alkalinity, determining nutrient availability and plant health.',
    howItWorks: 'pH scale ranges from 0-14, measuring hydrogen ion concentration in soil. 7 is neutral.',
    ranges: [
      { range: 'Below 5.5', meaning: 'Strongly acidic', color: 'red' },
      { range: '5.5-6.5', meaning: 'Slightly acidic (ideal)', color: 'lightgreen' },
      { range: '6.5-7.5', meaning: 'Neutral (optimal)', color: 'green' },
      { range: '7.5-8.5', meaning: 'Slightly alkaline', color: 'yellow' },
      { range: 'Above 8.5', meaning: 'Strongly alkaline', color: 'orange' }
    ],
    importance: 'pH affects nutrient availability. Most plants thrive in slightly acidic to neutral soil (6.0-7.5).',
    applications: ['Soil management', 'Crop selection', 'Forest restoration', 'Nutrient optimization']
  },
  pestAffected: {
    title: 'Pest Infestation Rate',
    icon: '🦠',
    description: 'Percentage of forest area affected by pest infestations, threatening tree health and biodiversity.',
    howItWorks: 'Remote sensing detects stress signatures in vegetation caused by pest damage, combined with ground surveys.',
    ranges: [
      { range: 'Below 5%', meaning: 'Low risk, healthy', color: 'green' },
      { range: '5-15%', meaning: 'Moderate concern', color: 'yellow' },
      { range: '15-30%', meaning: 'High risk', color: 'orange' },
      { range: '30-50%', meaning: 'Severe infestation', color: 'red' },
      { range: 'Above 50%', meaning: 'Critical outbreak', color: 'darkred' }
    ],
    importance: 'Pest outbreaks can devastate forests, reduce carbon sequestration, and increase fire risk from dead trees.',
    applications: ['Forest health monitoring', 'Pest control planning', 'Biodiversity assessment', 'Economic impact analysis']
  },
  fireRisk: {
    title: 'Wildfire Risk Index',
    icon: '🔥',
    description: 'Assesses the likelihood and potential severity of wildfires based on environmental conditions.',
    howItWorks: 'Combines temperature, humidity, wind speed, vegetation dryness, and historical fire data.',
    ranges: [
      { range: 'Below 10%', meaning: 'Low risk', color: 'green' },
      { range: '10-25%', meaning: 'Moderate risk', color: 'yellow' },
      { range: '25-50%', meaning: 'High risk', color: 'orange' },
      { range: '50-75%', meaning: 'Very high risk', color: 'red' },
      { range: 'Above 75%', meaning: 'Extreme danger', color: 'darkred' }
    ],
    importance: 'Wildfires destroy ecosystems, release massive CO₂, threaten communities, and can burn for months.',
    applications: ['Fire prevention', 'Resource allocation', 'Evacuation planning', 'Insurance assessment']
  },
  coverage: {
    title: 'Forest Coverage Area',
    icon: '🌲',
    description: 'Total area covered by forest canopy, measured in square kilometers.',
    howItWorks: 'Satellite imagery classifies land cover types using spectral signatures to identify forested areas.',
    importance: 'Forests cover 31% of Earth\'s land, storing carbon, producing oxygen, and supporting 80% of terrestrial biodiversity.',
    applications: ['Conservation tracking', 'Carbon accounting', 'Biodiversity monitoring', 'Climate modeling']
  }
};

const MetricDetailModal = ({ metric, value, onClose }) => {
  if (!metric || !metricDetails[metric]) return null;

  const details = metricDetails[metric];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-dark-card rounded-xl border-2 border-neon-green/50 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-6xl">{details.icon}</span>
              <div>
                <h2 className="text-3xl font-bold text-neon-green">{details.title}</h2>
                <p className="text-2xl text-white mt-2">Current Value: <span className="text-neon-blue">{value}</span></p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white text-3xl"
            >
              ×
            </button>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-neon-blue mb-2">What is it?</h3>
            <p className="text-gray-300 leading-relaxed">{details.description}</p>
          </div>

          {/* How it works */}
          {details.howItWorks && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-neon-blue mb-2">How it works</h3>
              <p className="text-gray-300 leading-relaxed">{details.howItWorks}</p>
              {details.formula && (
                <div className="mt-3 p-3 bg-dark-bg/50 rounded-lg border border-neon-green/30">
                  <code className="text-neon-green">{details.formula}</code>
                </div>
              )}
            </div>
          )}

          {/* Ranges */}
          {details.ranges && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-neon-blue mb-3">Value Ranges</h3>
              <div className="space-y-2">
                {details.ranges.map((range, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
                    <span className="text-gray-300">{range.range}</span>
                    <span className="text-gray-400">{range.meaning}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Importance */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-neon-blue mb-2">Why it matters</h3>
            <p className="text-gray-300 leading-relaxed">{details.importance}</p>
          </div>

          {/* Applications */}
          {details.applications && (
            <div>
              <h3 className="text-xl font-semibold text-neon-blue mb-3">Applications</h3>
              <div className="grid grid-cols-2 gap-3">
                {details.applications.map((app, idx) => (
                  <div key={idx} className="p-3 bg-neon-green/10 rounded-lg border border-neon-green/30">
                    <span className="text-gray-300">✓ {app}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MetricDetailModal;
