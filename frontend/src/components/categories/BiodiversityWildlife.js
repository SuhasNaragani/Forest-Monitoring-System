import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import CategoryNavigation from '../CategoryNavigation';

const BiodiversityWildlife = ({ onBack, onCategoryChange }) => {
  const metrics = [
    { name: 'Species Distribution', value: 2500, color: '#22c55e', desc: 'Amazon animal species' },
    { name: 'Plant Diversity', value: 40000, color: '#84cc16', desc: 'Plant species' },
    { name: 'Habitat Suitability', value: 89, color: '#10b981', desc: 'Index score' },
    { name: 'Migration Corridors', value: 18, color: '#06b6d4', desc: 'Active pathways' },
    { name: 'Fragmentation', value: 15, color: '#f59e0b', desc: 'Habitat separation (%)' },
    { name: 'Tree Types', value: 16000, color: '#8b5cf6', desc: 'Tree species count' }
  ];

  const habitatData = [
    { habitat: 'Rainforest', suitability: 95 },
    { habitat: 'Wetland', suitability: 88 },
    { habitat: 'Floodplain', suitability: 82 },
    { habitat: 'Riparian', suitability: 91 },
    { habitat: 'Terra Firme', suitability: 87 }
  ];

  const radarData = [
    { category: 'Mammals', value: 95 },
    { category: 'Birds', value: 98 },
    { category: 'Reptiles', value: 85 },
    { category: 'Amphibians', value: 92 },
    { category: 'Insects', value: 99 },
    { category: 'Plants', value: 97 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <CategoryNavigation currentCategory="biodiversity" onCategoryChange={onCategoryChange} onDashboard={onBack} />
      <div className="container mx-auto p-6 pt-32">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-6xl font-bold text-green-400">🦋</div>
          <div>
            <h1 className="text-4xl font-bold text-green-400">Amazon Biodiversity & Wildlife Habitat</h1>
            <p className="text-gray-400 mt-2">Monitors Amazon ecosystem diversity and wildlife living conditions</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-green-500/30">
          <h3 className="text-xl font-semibold text-green-400 mb-4">Amazon Habitat Suitability</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={habitatData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="habitat" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #22c55e', borderRadius: '8px' }} />
              <Bar dataKey="suitability" fill="#22c55e" name="Suitability Index" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">Amazon Biodiversity Index</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis dataKey="category" stroke="#9CA3AF" />
              <PolarRadiusAxis stroke="#9CA3AF" />
              <Radar name="Diversity Score" dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #22c55e', borderRadius: '8px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
      </div>
    </div>
  );
};

export default BiodiversityWildlife;