import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import CategoryNavigation from '../CategoryNavigation';

const AirAtmosphere = ({ onBack, onCategoryChange }) => {
  const metrics = [
    { name: 'AQI', value: 45, color: '#22c55e', desc: 'Air Quality Index' },
    { name: 'CO₂', value: 415, color: '#ef4444', desc: 'Concentration (ppm)' },
    { name: 'CH₄', value: 1.85, color: '#f59e0b', desc: 'Methane (ppm)' },
    { name: 'AOD', value: 0.15, color: '#8b5cf6', desc: 'Aerosol Optical Depth' },
    { name: 'Cloud Cover', value: 42, color: '#3b82f6', desc: 'Coverage (%)' },
    { name: 'Atm. Pressure', value: 1013, color: '#06b6d4', desc: 'Pressure (hPa)' }
  ];

  const airData = Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    aqi: 40 + Math.random() * 20,
    co2: 410 + Math.random() * 10
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <CategoryNavigation currentCategory="air" onCategoryChange={onCategoryChange} onDashboard={onBack} />
      <div className="container mx-auto p-6 pt-32">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-6xl font-bold text-purple-400">■</div>
          <div>
            <h1 className="text-4xl font-bold text-purple-400">Air & Atmospheric Conditions</h1>
            <p className="text-gray-400 mt-2">Tracks pollution and greenhouse gas impact over forests</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {metrics.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-4 border-2" style={{ borderColor: m.color }}>
            <h3 className="font-bold text-white text-sm mb-2">{m.name}</h3>
            <span className="text-2xl font-bold block" style={{ color: m.color }}>{m.value}</span>
            <p className="text-xs text-gray-400 mt-1">{m.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
        <h3 className="text-xl font-semibold text-purple-400 mb-4">Air Quality & CO₂ Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={airData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis yAxisId="left" stroke="#9CA3AF" />
            <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" />
            <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #8b5cf6', borderRadius: '8px' }} />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="aqi" stroke="#22c55e" strokeWidth={2} name="AQI" />
            <Line yAxisId="right" type="monotone" dataKey="co2" stroke="#ef4444" strokeWidth={2} name="CO₂ (ppm)" />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
      </div>
    </div>
  );
};

export default AirAtmosphere;
