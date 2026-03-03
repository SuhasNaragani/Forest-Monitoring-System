import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import CategoryNavigation from '../CategoryNavigation';

const PestDisease = ({ onBack, onCategoryChange }) => {
  const metrics = [
    { name: 'NDVI Anomalies', value: 8, color: '#ef4444', desc: 'Amazon stress zones detected' },
    { name: 'Pest-Infested', value: 8.7, color: '#f59e0b', desc: 'Affected area (%)' },
    { name: 'Reflectance Changes', value: 12, color: '#eab308', desc: 'Unusual patterns' },
    { name: 'Infection Indicators', value: 4, color: '#8b5cf6', desc: 'Fungal/bacterial' },
    { name: 'Stress Heat Index', value: 28, color: '#f97316', desc: 'Temperature stress' },
    { name: 'Productivity Decline', value: -2.1, color: '#dc2626', desc: 'Long-term drop (%)' }
  ];

  const pestTypes = [
    { name: 'Bark Beetles', value: 35, color: '#ef4444' },
    { name: 'Leaf Miners', value: 25, color: '#f59e0b' },
    { name: 'Caterpillars', value: 20, color: '#eab308' },
    { name: 'Aphids', value: 12, color: '#84cc16' },
    { name: 'Others', value: 8, color: '#22c55e' }
  ];

  const infectionData = [
    { month: 'Jan', infected: 8.2, treated: 6.1 },
    { month: 'Feb', infected: 9.5, treated: 7.2 },
    { month: 'Mar', infected: 11.3, treated: 8.8 },
    { month: 'Apr', infected: 10.1, treated: 7.9 },
    { month: 'May', infected: 8.7, treated: 6.5 },
    { month: 'Jun', infected: 7.4, treated: 5.8 }
  ];

  const infectionZones = [
    { id: 1, location: 'Rondônia', severity: 'high', type: 'Bark Beetle', area: 15.2 },
    { id: 2, location: 'Amazonas', severity: 'moderate', type: 'Leaf Miner', area: 8.7 },
    { id: 3, location: 'Acre', severity: 'low', type: 'Caterpillar', area: 4.3 },
    { id: 4, location: 'Pará', severity: 'high', type: 'Aphids', area: 12.5 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <CategoryNavigation currentCategory="pest" onCategoryChange={onCategoryChange} onDashboard={onBack} />
      <div className="container mx-auto p-6 pt-32">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-6xl font-bold text-yellow-400">🦠</div>
          <div>
            <h1 className="text-4xl font-bold text-yellow-400">Amazon Pest, Disease & Vegetation Stress</h1>
            <p className="text-gray-400 mt-2">Detects Amazon forest areas affected by pests, diseases, or stress</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {metrics.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-4 border-2" style={{ borderColor: m.color }}>
            <h3 className="font-bold text-white text-sm mb-2">{m.name}</h3>
            <span className="text-2xl font-bold block" style={{ color: m.color }}>{m.value}</span>
            <p className="text-xs text-gray-400">{m.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-yellow-500/30 mb-6">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">Amazon Pest Infection Zones</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {infectionZones.map(zone => (
            <div key={zone.id} className="p-4 bg-yellow-900/20 rounded-lg border border-yellow-500/30">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold text-yellow-400">{zone.location}</h4>
                <span className={`px-2 py-1 rounded text-xs ${
                  zone.severity === 'high' ? 'bg-red-600/20 text-red-400' :
                  zone.severity === 'moderate' ? 'bg-orange-600/20 text-orange-400' :
                  'bg-yellow-600/20 text-yellow-400'
                }`}>
                  {zone.severity}
                </span>
              </div>
              <p className="text-sm text-gray-300">Type: {zone.type}</p>
              <p className="text-sm text-gray-300">Area: {zone.area} km²</p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-yellow-500/30">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">Amazon Pest Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pestTypes} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                {pestTypes.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-orange-500/30">
          <h3 className="text-xl font-semibold text-orange-400 mb-4">Infection vs Treatment</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={infectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #f59e0b', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="infected" fill="#ef4444" name="Infected (km²)" />
              <Bar dataKey="treated" fill="#22c55e" name="Treated (km²)" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
      </div>
    </div>
  );

};

export default PestDisease;