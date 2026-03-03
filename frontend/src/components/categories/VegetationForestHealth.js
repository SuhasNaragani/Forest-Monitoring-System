import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import CategoryNavigation from '../CategoryNavigation';

const VegetationForestHealth = ({ onBack, onCategoryChange }) => {
  const [metrics, setMetrics] = useState([]);
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {
    // Amazon Forest Vegetation Data - Instant Load
    const amazonMetrics = [
      { id: 'ndvi', name: 'NDVI', value: '0.78', color: '#22c55e', desc: 'Amazon vegetation health/greenness' },
      { id: 'evi', name: 'EVI', value: '0.73', color: '#84cc16', desc: 'Enhanced vegetation index for dense forests' },
      { id: 'canopy', name: 'Canopy Cover', value: '78%', color: '#10b981', desc: 'Amazon tree density percentage' },
      { id: 'biomass', name: 'Biomass', value: '265', color: '#059669', desc: 'Amazon forest biomass (tons/ha)' },
      { id: 'carbon', name: 'Carbon Stock', value: '1988', color: '#0d9488', desc: 'CO₂ stored in Amazon (tons)' },
      { id: 'productivity', name: 'Productivity', value: '92', color: '#14b8a6', desc: 'Amazon growth rate index' },
      { id: 'species', name: 'Species', value: '45', color: '#06b6d4', desc: 'Plant/tree types per hectare' }
    ];

    const amazonTrendData = [
      { month: 'Jan', ndvi: 0.76, evi: 0.71 },
      { month: 'Feb', ndvi: 0.78, evi: 0.73 },
      { month: 'Mar', ndvi: 0.79, evi: 0.74 },
      { month: 'Apr', ndvi: 0.81, evi: 0.76 },
      { month: 'May', ndvi: 0.80, evi: 0.75 },
      { month: 'Jun', ndvi: 0.77, evi: 0.72 },
      { month: 'Jul', ndvi: 0.75, evi: 0.70 },
      { month: 'Aug', ndvi: 0.74, evi: 0.69 },
      { month: 'Sep', ndvi: 0.76, evi: 0.71 },
      { month: 'Oct', ndvi: 0.78, evi: 0.73 },
      { month: 'Nov', ndvi: 0.79, evi: 0.74 },
      { month: 'Dec', ndvi: 0.77, evi: 0.72 }
    ];

    setMetrics(amazonMetrics);
    setTrendData(amazonTrendData);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <CategoryNavigation currentCategory="vegetation" onCategoryChange={onCategoryChange} onDashboard={onBack} />
      <div className="container mx-auto p-6 pt-32">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center space-x-4">
            <div className="text-6xl font-bold text-neon-green">🌳</div>
            <div>
              <h1 className="text-4xl font-bold text-neon-green">Amazon Vegetation & Forest Health</h1>
              <p className="text-gray-400 mt-2">Real-time monitoring of Amazon rainforest vegetation health and biomass</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {metrics.map((metric, idx) => (
            <motion.div 
              key={metric.id} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: idx * 0.05 }}
              className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-4 border-2 hover:scale-105 transition-all" 
              style={{ borderColor: metric.color }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-white text-lg">{metric.name}</h3>
                <span className="text-2xl font-bold" style={{ color: metric.color }}>{metric.value}</span>
              </div>
              <p className="text-xs text-gray-400">{metric.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-green-500/30 mb-6">
          <h3 className="text-xl font-semibold text-green-400 mb-4">Amazon Vegetation Trends (2024)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #22c55e', borderRadius: '8px' }} />
              <Legend />
              <Area type="monotone" dataKey="ndvi" stroke="#22c55e" fill="rgba(34, 197, 94, 0.3)" name="NDVI" />
              <Area type="monotone" dataKey="evi" stroke="#84cc16" fill="rgba(132, 204, 22, 0.3)" name="EVI" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {metrics.map((metric, idx) => (
            <motion.div 
              key={metric.id} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: idx * 0.1 }}
              className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border" 
              style={{ borderColor: `${metric.color}50` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold" style={{ color: metric.color }}>{metric.name}</h3>
                  <p className="text-sm text-gray-400">{metric.desc}</p>
                </div>
                <span className="text-3xl font-bold" style={{ color: metric.color }}>{metric.value}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div 
                  className="h-3 rounded-full" 
                  style={{ 
                    width: `${Math.min(parseFloat(metric.value) * 100 || 75, 100)}%`, 
                    backgroundColor: metric.color 
                  }}
                ></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VegetationForestHealth;