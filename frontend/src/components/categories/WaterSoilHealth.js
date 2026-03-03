import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import CategoryNavigation from '../CategoryNavigation';

const WaterSoilHealth = ({ onBack, onCategoryChange }) => {
  const [metrics, setMetrics] = useState([]);
  const [rainfallData, setRainfallData] = useState([]);

  useEffect(() => {
    // Amazon Water & Soil Data - Instant Load
    const amazonMetrics = [
      { name: 'NDWI', value: '0.32', color: '#3b82f6', desc: 'Amazon surface water presence' },
      { name: 'MNDWI', value: '0.35', color: '#06b6d4', desc: 'Enhanced water extraction' },
      { name: 'Rainfall', value: '2300', color: '#0ea5e9', desc: 'Annual precipitation (mm)' },
      { name: 'Soil Moisture', value: '68.4', color: '#8b5cf6', desc: 'Water content (%)' },
      { name: 'Soil pH', value: '6.2', color: '#a855f7', desc: 'Slightly acidic level' },
      { name: 'Soil Organic Carbon', value: '3.8', color: '#84cc16', desc: 'High fertility (%)' },
      { name: 'Surface Water Area', value: '122', color: '#14b8a6', desc: 'Water bodies (km²)' },
      { name: 'Drought Index', value: '0.18', color: '#f59e0b', desc: 'Low drought risk' }
    ];

    const amazonRainfall = [
      { month: 'Jan', rainfall: 280 }, { month: 'Feb', rainfall: 290 }, { month: 'Mar', rainfall: 310 },
      { month: 'Apr', rainfall: 300 }, { month: 'May', rainfall: 220 }, { month: 'Jun', rainfall: 110 },
      { month: 'Jul', rainfall: 60 }, { month: 'Aug', rainfall: 50 }, { month: 'Sep', rainfall: 80 },
      { month: 'Oct', rainfall: 125 }, { month: 'Nov', rainfall: 180 }, { month: 'Dec', rainfall: 240 }
    ];

    setMetrics(amazonMetrics);
    setRainfallData(amazonRainfall);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <CategoryNavigation currentCategory="water" onCategoryChange={onCategoryChange} onDashboard={onBack} />
      <div className="container mx-auto p-6 pt-32">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-6xl font-bold text-blue-400">💧</div>
          <div>
            <h1 className="text-4xl font-bold text-blue-400">Amazon Water & Soil Health</h1>
            <p className="text-gray-400 mt-2">Monitors Amazon water bodies, soil conditions, and drought impact</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metrics.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-4 border-2" style={{ borderColor: m.color }}>
            <h3 className="font-bold text-white text-lg mb-2">{m.name}</h3>
            <span className="text-2xl font-bold block" style={{ color: m.color }}>{m.value}</span>
            <p className="text-xs text-gray-400 mt-1">{m.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">Amazon Rainfall Patterns</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rainfallData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #3b82f6', borderRadius: '8px' }} />
              <Bar dataKey="rainfall" fill="#3b82f6" name="Rainfall (mm)" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
          <h3 className="text-xl font-semibold text-purple-400 mb-4">Amazon Soil Health Indicators</h3>
          <div className="space-y-4">
            {[
              { label: 'pH Level', value: 6.2, optimal: '6.0-7.0', color: '#a855f7' },
              { label: 'Moisture', value: 68.4, optimal: '60-80%', color: '#8b5cf6' },
              { label: 'Organic Carbon', value: 3.8, optimal: '3-5%', color: '#84cc16' }
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">{item.label}</span>
                  <span className="font-bold" style={{ color: item.color }}>{item.value}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="h-2 rounded-full" style={{ width: `${Math.min(item.value * 10, 100)}%`, backgroundColor: item.color }}></div>
                </div>
                <p className="text-xs text-gray-400 mt-1">Optimal: {item.optimal}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      </div>
    </div>
  );

};

export default WaterSoilHealth;