import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const MetricsPanel = () => {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/forest/metrics');
        setMetrics(response.data);
      } catch (error) {
        console.error('Error fetching metrics:', error);
        // Fallback data
        setMetrics({
          coverage: 2847.5,
          deforestation: -2.3,
          ndvi: 0.72,
          waterLevel: 68.4,
          temperature: 24.8,
          humidity: 76.2,
          ph: 6.8,
          pestAffected: 12.3
        });
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!metrics) return <div className="text-center text-neon-green">Loading metrics...</div>;

  const metricCards = [
    { title: 'Forest Coverage', value: `${metrics.coverage} km²`, icon: '🌲', color: 'neon-green' },
    { title: 'Deforestation', value: `${metrics.deforestation}%`, icon: '📉', color: metrics.deforestation < 0 ? 'red-500' : 'neon-green' },
    { title: 'NDVI Index', value: metrics.ndvi.toFixed(2), icon: '🌿', color: 'neon-green' },
    { title: 'Water Level', value: `${metrics.waterLevel}%`, icon: '💧', color: 'neon-blue' },
    { title: 'Temperature', value: `${metrics.temperature}°C`, icon: '🌡️', color: 'yellow-400' },
    { title: 'Humidity', value: `${metrics.humidity}%`, icon: '💨', color: 'neon-blue' },
    { title: 'Soil pH', value: metrics.ph.toFixed(1), icon: '🧪', color: 'purple-400' },
    { title: 'Pest Affected', value: `${metrics.pestAffected}%`, icon: '🐛', color: 'red-400' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {metricCards.map((metric, index) => (
        <motion.div
          key={metric.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-4 neon-border hover:glow transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">{metric.icon}</span>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`w-3 h-3 rounded-full bg-${metric.color}`}
            />
          </div>
          <h3 className="text-sm text-gray-400 mb-1">{metric.title}</h3>
          <p className={`text-xl font-bold text-${metric.color}`}>{metric.value}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default MetricsPanel;