import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import CategoryNavigation from '../CategoryNavigation';

const ClimateTrends = ({ onBack, onCategoryChange }) => {
  const metrics = [
    { name: 'Seasonal Trends', value: 4, color: '#22c55e', desc: 'Amazon seasons analyzed' },
    { name: 'Rainfall Correlation', value: 0.91, color: '#3b82f6', desc: 'NDVI correlation' },
    { name: 'Temp vs Deforestation', value: 0.68, color: '#ef4444', desc: 'Correlation index' },
    { name: 'Carbon Balance', value: '+2850', color: '#10b981', desc: 'Net absorption (tons)' },
    { name: 'AI Forecast', value: 94, color: '#8b5cf6', desc: 'Prediction accuracy (%)' }
  ];

  const yearlyTrends = [
    { year: '2014', ndvi: 0.76, temp: 25.2, rainfall: 2180 },
    { year: '2015', ndvi: 0.74, temp: 25.8, rainfall: 2050 },
    { year: '2016', ndvi: 0.72, temp: 26.1, rainfall: 1980 },
    { year: '2017', ndvi: 0.75, temp: 25.9, rainfall: 2120 },
    { year: '2018', ndvi: 0.77, temp: 25.7, rainfall: 2240 },
    { year: '2019', ndvi: 0.78, temp: 26.0, rainfall: 2190 },
    { year: '2020', ndvi: 0.76, temp: 26.3, rainfall: 2080 },
    { year: '2021', ndvi: 0.79, temp: 26.1, rainfall: 2280 },
    { year: '2022', ndvi: 0.78, temp: 26.4, rainfall: 2150 },
    { year: '2023', ndvi: 0.80, temp: 26.2, rainfall: 2320 }
  ];

  const carbonData = [
    { year: '2019', emission: 1200, absorption: 2850 },
    { year: '2020', emission: 1350, absorption: 2920 },
    { year: '2021', emission: 1180, absorption: 3100 },
    { year: '2022', emission: 1280, absorption: 2980 },
    { year: '2023', emission: 1150, absorption: 3200 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <CategoryNavigation currentCategory="climate" onCategoryChange={onCategoryChange} onDashboard={onBack} />
      <div className="container mx-auto p-6 pt-32">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-6xl font-bold text-blue-400">🌡️</div>
          <div>
            <h1 className="text-4xl font-bold text-blue-400">Amazon Climate & Environmental Trends</h1>
            <p className="text-gray-400 mt-2">Tracks long-term patterns in Amazon forest health and climate drivers</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        {metrics.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-4 border-2" style={{ borderColor: m.color }}>
            <h3 className="font-bold text-white text-sm mb-2">{m.name}</h3>
            <span className="text-2xl font-bold block" style={{ color: m.color }}>{m.value}</span>
            <p className="text-xs text-gray-400">{m.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">Amazon Long-Term Climate Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={yearlyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="year" stroke="#9CA3AF" />
              <YAxis yAxisId="left" stroke="#9CA3AF" />
              <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #3b82f6', borderRadius: '8px' }} />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="ndvi" stroke="#22c55e" strokeWidth={2} name="NDVI" />
              <Line yAxisId="right" type="monotone" dataKey="temp" stroke="#ef4444" strokeWidth={2} name="Temperature (°C)" />
              <Line yAxisId="right" type="monotone" dataKey="rainfall" stroke="#3b82f6" strokeWidth={2} name="Rainfall (mm)" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-green-500/30">
          <h3 className="text-xl font-semibold text-green-400 mb-4">Amazon Carbon Emission vs Absorption</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={carbonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="year" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #22c55e', borderRadius: '8px' }} />
              <Legend />
              <Area type="monotone" dataKey="emission" stroke="#ef4444" fill="rgba(239, 68, 68, 0.3)" name="Emission (tons)" />
              <Area type="monotone" dataKey="absorption" stroke="#22c55e" fill="rgba(34, 197, 94, 0.3)" name="Absorption (tons)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
          <h3 className="text-xl font-semibold text-purple-400 mb-4">Amazon AI Predictions</h3>
          <div className="space-y-4">
            {[
              { label: 'Forest Health Trend', prediction: 'Stable', confidence: 94, color: '#22c55e' },
              { label: 'Deforestation Risk', prediction: 'Low', confidence: 89, color: '#22c55e' },
              { label: 'Climate Impact', prediction: 'Moderate', confidence: 86, color: '#f59e0b' }
            ].map((pred, i) => (
              <div key={i} className="p-4 bg-dark-bg/50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-white font-semibold">{pred.label}</span>
                  <span className="font-bold" style={{ color: pred.color }}>{pred.prediction}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-700 rounded-full h-2">
                    <div className="h-2 rounded-full" style={{ width: `${pred.confidence}%`, backgroundColor: pred.color }}></div>
                  </div>
                  <span className="text-sm text-gray-400">{pred.confidence}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      </div>
    </div>
  );
};

export default ClimateTrends;