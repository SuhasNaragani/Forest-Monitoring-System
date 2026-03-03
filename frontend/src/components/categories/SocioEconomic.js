import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import CategoryNavigation from '../CategoryNavigation';

const SocioEconomic = ({ onBack, onCategoryChange }) => {
  const metrics = [
    { name: 'Settlements', value: 28, color: '#8b5cf6', desc: 'Amazon population centers' },
    { name: 'Agriculture Expansion', value: 8.2, color: '#eab308', desc: 'Farmland growth (%)' },
    { name: 'Infrastructure', value: 5, color: '#06b6d4', desc: 'Development projects' },
    { name: 'Mining Zones', value: 2, color: '#ef4444', desc: 'Extraction sites' },
    { name: 'Illegal Logging', value: 3, color: '#dc2626', desc: 'Hotspots detected' },
    { name: 'Protected Areas', value: 78, color: '#22c55e', desc: 'Coverage (%)' }
  ];

  const populationData = [
    { year: '2014', population: 28500 },
    { year: '2015', population: 29200 },
    { year: '2016', population: 30100 },
    { year: '2017', population: 31800 },
    { year: '2018', population: 32400 },
    { year: '2019', population: 33200 },
    { year: '2020', population: 33800 },
    { year: '2021', population: 34500 },
    { year: '2022', population: 35100 },
    { year: '2023', population: 35800 }
  ];

  const impactData = [
    { month: 'Jan', logging: 2.1, agriculture: 4.5 },
    { month: 'Feb', logging: 1.8, agriculture: 5.2 },
    { month: 'Mar', logging: 2.5, agriculture: 6.1 },
    { month: 'Apr', logging: 3.2, agriculture: 7.8 },
    { month: 'May', logging: 2.9, agriculture: 6.9 },
    { month: 'Jun', logging: 2.3, agriculture: 5.7 }
  ];

  const humanActivityZones = [
    { id: 1, location: 'Manaus Region', type: 'Settlement', population: 15000, activity: 'moderate' },
    { id: 2, location: 'Rondônia', type: 'Mining', workers: 350, activity: 'high' },
    { id: 3, location: 'Acre', type: 'Agriculture', area: 28, activity: 'moderate' },
    { id: 4, location: 'Pará', type: 'Logging', area: 18, activity: 'high' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <CategoryNavigation currentCategory="socioeconomic" onCategoryChange={onCategoryChange} onDashboard={onBack} />
      <div className="container mx-auto p-6 pt-32">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-6xl font-bold text-cyan-400">🏘️</div>
          <div>
            <h1 className="text-4xl font-bold text-cyan-400">Amazon Socio-Economic & Human Activity</h1>
            <p className="text-gray-400 mt-2">Tracks how people and human developments impact the Amazon forests</p>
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

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-cyan-500/30 mb-6">
        <h3 className="text-xl font-semibold text-cyan-400 mb-4">Amazon Human Activity Zones</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {humanActivityZones.map(zone => (
            <div key={zone.id} className="p-4 bg-cyan-900/20 rounded-lg border border-cyan-500/30">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold text-cyan-400">{zone.location}</h4>
                <span className={`px-2 py-1 rounded text-xs ${
                  zone.activity === 'high' ? 'bg-red-600/20 text-red-400' :
                  zone.activity === 'moderate' ? 'bg-orange-600/20 text-orange-400' :
                  'bg-green-600/20 text-green-400'
                }`}>
                  {zone.activity}
                </span>
              </div>
              <p className="text-sm text-gray-300">Type: {zone.type}</p>
              {zone.population && <p className="text-sm text-gray-300">Population: {zone.population.toLocaleString()}</p>}
              {zone.area && <p className="text-sm text-gray-300">Area: {zone.area} km²</p>}
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
          <h3 className="text-xl font-semibold text-purple-400 mb-4">Amazon Population Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={populationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="year" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #8b5cf6', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="population" stroke="#8b5cf6" strokeWidth={3} name="Population" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/30">
          <h3 className="text-xl font-semibold text-red-400 mb-4">Amazon Human Impact</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={impactData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #ef4444', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="logging" fill="#ef4444" name="Logging (km²)" />
              <Bar dataKey="agriculture" fill="#eab308" name="Agriculture (km²)" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
      </div>
    </div>
  );

};

export default SocioEconomic;