import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import CategoryNavigation from '../CategoryNavigation';

const TopographyTerrain = ({ onBack, onCategoryChange }) => {
  const metrics = [
    { name: 'Elevation', value: 180, color: '#8b5cf6', desc: 'Amazon avg altitude (m)' },
    { name: 'Slope', value: 2.8, color: '#f59e0b', desc: 'Average steepness (°)' },
    { name: 'Aspect', value: 'N', color: '#06b6d4', desc: 'Sunlight exposure' },
    { name: 'Drainage', value: 12, color: '#3b82f6', desc: 'River systems' },
    { name: 'Erosion Risk', value: 18, color: '#ef4444', desc: 'High risk zones (%)' },
    { name: 'Flood Risk', value: 35, color: '#dc2626', desc: 'Floodplain areas (%)' }
  ];

  const elevationData = [
    { distance: 0, elevation: 120 },
    { distance: 5, elevation: 135 },
    { distance: 10, elevation: 158 },
    { distance: 15, elevation: 172 },
    { distance: 20, elevation: 189 },
    { distance: 25, elevation: 205 },
    { distance: 30, elevation: 198 },
    { distance: 35, elevation: 185 },
    { distance: 40, elevation: 167 },
    { distance: 45, elevation: 152 },
    { distance: 50, elevation: 140 },
    { distance: 55, elevation: 128 },
    { distance: 60, elevation: 115 },
    { distance: 65, elevation: 108 },
    { distance: 70, elevation: 95 },
    { distance: 75, elevation: 88 },
    { distance: 80, elevation: 82 },
    { distance: 85, elevation: 78 },
    { distance: 90, elevation: 75 },
    { distance: 95, elevation: 72 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <CategoryNavigation currentCategory="topography" onCategoryChange={onCategoryChange} onDashboard={onBack} />
      <div className="container mx-auto p-6 pt-32">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-6xl font-bold text-purple-400">🏔️</div>
          <div>
            <h1 className="text-4xl font-bold text-purple-400">Amazon Topography & Terrain</h1>
            <p className="text-gray-400 mt-2">Analyzes Amazon land structure influencing water flow, erosion, and forest type</p>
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

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
        <h3 className="text-xl font-semibold text-purple-400 mb-4">Amazon Basin Elevation Profile</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={elevationData}>
            <defs>
              <linearGradient id="elevGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="distance" stroke="#9CA3AF" label={{ value: 'Distance (km)', position: 'insideBottom', offset: -5 }} />
            <YAxis stroke="#9CA3AF" label={{ value: 'Elevation (m)', angle: -90, position: 'insideLeft' }} />
            <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #8b5cf6', borderRadius: '8px' }} />
            <Area type="monotone" dataKey="elevation" stroke="#8b5cf6" fill="url(#elevGrad)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
      </div>
    </div>
  );
};

export default TopographyTerrain;