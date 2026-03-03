import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import CategoryNavigation from '../CategoryNavigation';

const DeforestationLandUse = ({ onBack, onCategoryChange }) => {
  const [metrics, setMetrics] = useState([]);
  const [deforestationZones, setDeforestationZones] = useState([]);

  const lossData = [
    { year: '2019', loss: 132, gain: 28 },
    { year: '2020', loss: 145, gain: 32 },
    { year: '2021', loss: 128, gain: 35 },
    { year: '2022', loss: 118, gain: 38 },
    { year: '2023', loss: 124, gain: 42 }
  ];

  const landUse = [
    { name: 'Forest', value: 65, color: '#22c55e' },
    { name: 'Agriculture', value: 18, color: '#eab308' },
    { name: 'Urban', value: 8, color: '#8b5cf6' },
    { name: 'Water', value: 6, color: '#3b82f6' },
    { name: 'Barren', value: 3, color: '#9ca3af' }
  ];

  useEffect(() => {
    // Amazon Deforestation Data - Instant Load
    const amazonMetrics = [
      { name: 'Forest Loss', value: '-0.8', color: '#ef4444', desc: 'Annual change (%)' },
      { name: 'Tree Cover Change', value: '-124.7', color: '#f59e0b', desc: 'Area lost (km²)' },
      { name: 'LULC Classification', value: '8', color: '#22c55e', desc: 'Land use types' },
      { name: 'Agricultural Expansion', value: '12.5', color: '#eab308', desc: 'Farmland growth (%)' },
      { name: 'Urbanization', value: '3.2', color: '#8b5cf6', desc: 'Built-up index' },
      { name: 'Infrastructure', value: '45', color: '#06b6d4', desc: 'New roads (km)' },
      { name: 'Deforestation Risk', value: '23', color: '#dc2626', desc: 'AI prediction (%)' }
    ];

    const amazonZones = [
      { id: 1, lat: -3.4653, lng: -62.2159, severity: 'critical', area: 45.2, year: 2024, location: 'Rondônia' },
      { id: 2, lat: -3.1190, lng: -60.0217, severity: 'high', area: 32.7, year: 2024, location: 'Amazonas' },
      { id: 3, lat: -2.9180, lng: -59.9542, severity: 'moderate', area: 18.5, year: 2024, location: 'Pará' },
      { id: 4, lat: -3.6, lng: -61.8, severity: 'high', area: 28.3, year: 2024, location: 'Acre' }
    ];

    setMetrics(amazonMetrics);
    setDeforestationZones(amazonZones);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <CategoryNavigation currentCategory="deforestation" onCategoryChange={onCategoryChange} onDashboard={onBack} />
      <div className="container mx-auto p-6 pt-32">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-6xl font-bold text-red-400">🪓</div>
          <div>
            <h1 className="text-4xl font-bold text-red-400">Amazon Deforestation & Land Use Change</h1>
            <p className="text-gray-400 mt-2">Tracks Amazon forest changes due to human and environmental activity</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metrics.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-4 border-2" style={{ borderColor: m.color }}>
            <h3 className="font-bold text-white text-lg mb-2">{m.name}</h3>
            <span className="text-2xl font-bold block" style={{ color: m.color }}>{m.value}</span>
            <p className="text-xs text-gray-400">{m.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/30 mb-6">
        <h3 className="text-xl font-semibold text-red-400 mb-4">Amazon Deforestation Hotspots</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {deforestationZones.map(zone => (
            <div key={zone.id} className="p-4 bg-red-900/20 rounded-lg border border-red-500/30">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold text-red-400">{zone.location}</h4>
                <span className={`px-2 py-1 rounded text-xs ${
                  zone.severity === 'critical' ? 'bg-red-600/20 text-red-400' :
                  zone.severity === 'high' ? 'bg-orange-600/20 text-orange-400' :
                  'bg-yellow-600/20 text-yellow-400'
                }`}>
                  {zone.severity}
                </span>
              </div>
              <p className="text-sm text-gray-300">Area Lost: {zone.area} km²</p>
              <p className="text-xs text-gray-400">Coordinates: {zone.lat.toFixed(3)}, {zone.lng.toFixed(3)}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/30">
          <h3 className="text-xl font-semibold text-red-400 mb-4">Amazon Forest Loss vs Gain</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={lossData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="year" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #ef4444', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="loss" fill="#ef4444" name="Forest Loss (km²)" />
              <Bar dataKey="gain" fill="#22c55e" name="Forest Gain (km²)" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-green-500/30">
          <h3 className="text-xl font-semibold text-green-400 mb-4">Amazon Land Use Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={landUse} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                {landUse.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
      </div>
    </div>
  );

};

export default DeforestationLandUse;