import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from 'recharts';

const VegetationIndices = ({ onBack }) => {
  const [selectedIndex, setSelectedIndex] = useState('all');

  const indices = [
    {
      id: 'ndvi',
      name: 'NDVI',
      fullName: 'Normalized Difference Vegetation Index',
      value: 0.72,
      status: 'Healthy',
      color: '#22c55e',
      formula: '(NIR - Red) / (NIR + Red)',
      description: 'Measures overall vegetation health and density',
      range: '-1 to +1',
      optimal: '0.6 - 0.9'
    },
    {
      id: 'evi',
      name: 'EVI',
      fullName: 'Enhanced Vegetation Index',
      value: 0.68,
      status: 'Good',
      color: '#84cc16',
      formula: '2.5 * ((NIR - Red) / (NIR + 6*Red - 7.5*Blue + 1))',
      description: 'Improved sensitivity in high biomass regions',
      range: '-1 to +1',
      optimal: '0.5 - 0.8'
    },
    {
      id: 'savi',
      name: 'SAVI',
      fullName: 'Soil Adjusted Vegetation Index',
      value: 0.65,
      status: 'Moderate',
      color: '#f59e0b',
      formula: '((NIR - Red) / (NIR + Red + L)) * (1 + L)',
      description: 'Minimizes soil brightness influences',
      range: '-1 to +1',
      optimal: '0.4 - 0.7'
    },
    {
      id: 'chlorophyll',
      name: 'Chlorophyll',
      fullName: 'Chlorophyll Content Index',
      value: 0.58,
      status: 'Moderate',
      color: '#10b981',
      formula: '(NIR / Green) - 1',
      description: 'Estimates leaf chlorophyll concentration',
      range: '0 to 10',
      optimal: '2 - 8'
    },
    {
      id: 'sipi',
      name: 'SIPI',
      fullName: 'Structure Insensitive Pigment Index',
      value: 0.82,
      status: 'Excellent',
      color: '#06b6d4',
      formula: '(NIR - Blue) / (NIR - Red)',
      description: 'Measures carotenoid to chlorophyll ratio',
      range: '0 to 2',
      optimal: '0.8 - 1.8'
    },
    {
      id: 'ari1',
      name: 'ARI1',
      fullName: 'Anthocyanin Reflectance Index 1',
      value: 0.45,
      status: 'Normal',
      color: '#8b5cf6',
      formula: '(1 / Green) - (1 / Red Edge)',
      description: 'Detects anthocyanin content in leaves',
      range: '0 to 0.2',
      optimal: '0.01 - 0.1'
    },
    {
      id: 'ndwi',
      name: 'NDWI',
      fullName: 'Normalized Difference Water Index',
      value: 0.38,
      status: 'Adequate',
      color: '#3b82f6',
      formula: '(Green - NIR) / (Green + NIR)',
      description: 'Measures vegetation water content',
      range: '-1 to +1',
      optimal: '0.2 - 0.5'
    },
    {
      id: 'gndvi',
      name: 'GNDVI',
      fullName: 'Green NDVI',
      value: 0.71,
      status: 'Healthy',
      color: '#14b8a6',
      formula: '(NIR - Green) / (NIR + Green)',
      description: 'More sensitive to chlorophyll than NDVI',
      range: '-1 to +1',
      optimal: '0.5 - 0.8'
    }
  ];

  const trendData = Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    ndvi: 0.65 + Math.sin(i * 0.5) * 0.1,
    evi: 0.60 + Math.sin(i * 0.5) * 0.08,
    savi: 0.58 + Math.sin(i * 0.5) * 0.07,
    chlorophyll: 0.55 + Math.sin(i * 0.5) * 0.05,
    sipi: 0.75 + Math.sin(i * 0.5) * 0.07,
    ari1: 0.40 + Math.sin(i * 0.5) * 0.05
  }));

  const radarData = indices.map(idx => ({
    index: idx.name,
    value: idx.value * 100,
    fullMark: 100
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <button onClick={onBack} className="flex items-center space-x-2 text-neon-green hover:text-white transition-colors mb-4">
          <span className="text-2xl">←</span>
          <span className="text-lg">Back to Dashboard</span>
        </button>
        <div className="flex items-center space-x-4">
          <span className="text-6xl">🌱</span>
          <div>
            <h1 className="text-4xl font-bold text-neon-green">Vegetation Indices</h1>
            <p className="text-gray-400 mt-2">Advanced spectral analysis for comprehensive forest health assessment</p>
          </div>
        </div>
      </motion.div>

      {/* Index Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {indices.map((index, idx) => (
          <motion.div
            key={index.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => setSelectedIndex(index.id)}
            className={`bg-dark-card/60 backdrop-blur-sm rounded-lg p-4 border cursor-pointer transition-all hover:scale-105 ${
              selectedIndex === index.id ? 'border-2' : 'border'
            }`}
            style={{ borderColor: index.color }}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg" style={{ color: index.color }}>{index.name}</h3>
              <span className="text-2xl font-bold" style={{ color: index.color }}>{index.value}</span>
            </div>
            <p className="text-xs text-gray-400 mb-2">{index.fullName}</p>
            <div className="flex items-center justify-between">
              <span className={`text-xs px-2 py-1 rounded ${
                index.status === 'Excellent' || index.status === 'Healthy' ? 'bg-green-900/30 text-green-400' :
                index.status === 'Good' || index.status === 'Moderate' ? 'bg-yellow-900/30 text-yellow-400' :
                'bg-blue-900/30 text-blue-400'
              }`}>{index.status}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-green-500/30">
          <h3 className="text-xl font-semibold text-green-400 mb-4">📊 Indices Comparison</h3>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis dataKey="index" stroke="#9CA3AF" />
              <PolarRadiusAxis stroke="#9CA3AF" />
              <Radar name="Current Values" dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #22c55e', borderRadius: '8px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">📈 Annual Trends</h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" domain={[0, 1]} />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #3b82f6', borderRadius: '8px' }} />
              <Legend />
              <Line type="monotone" dataKey="ndvi" stroke="#22c55e" strokeWidth={2} name="NDVI" />
              <Line type="monotone" dataKey="evi" stroke="#84cc16" strokeWidth={2} name="EVI" />
              <Line type="monotone" dataKey="savi" stroke="#f59e0b" strokeWidth={2} name="SAVI" />
              <Line type="monotone" dataKey="sipi" stroke="#06b6d4" strokeWidth={2} name="SIPI" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Detailed Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {indices.slice(0, 4).map((index, idx) => (
          <motion.div
            key={index.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border"
            style={{ borderColor: `${index.color}50` }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold" style={{ color: index.color }}>{index.fullName}</h3>
              <span className="text-3xl font-bold" style={{ color: index.color }}>{index.value}</span>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <h4 className="font-semibold text-white mb-1">Formula</h4>
                <code className="text-xs bg-dark-bg/50 p-2 rounded block" style={{ color: index.color }}>
                  {index.formula}
                </code>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Description</h4>
                <p className="text-gray-300">{index.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-white mb-1">Range</h4>
                  <p className="text-gray-400">{index.range}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Optimal</h4>
                  <p className="text-gray-400">{index.optimal}</p>
                </div>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div className="h-2 rounded-full" style={{ width: `${index.value * 100}%`, backgroundColor: index.color }}></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Additional Indices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {indices.slice(4).map((index, idx) => (
          <motion.div
            key={index.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border"
            style={{ borderColor: `${index.color}50` }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold" style={{ color: index.color }}>{index.fullName}</h3>
              <span className="text-3xl font-bold" style={{ color: index.color }}>{index.value}</span>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <h4 className="font-semibold text-white mb-1">Formula</h4>
                <code className="text-xs bg-dark-bg/50 p-2 rounded block" style={{ color: index.color }}>
                  {index.formula}
                </code>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Description</h4>
                <p className="text-gray-300">{index.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-white mb-1">Range</h4>
                  <p className="text-gray-400">{index.range}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Optimal</h4>
                  <p className="text-gray-400">{index.optimal}</p>
                </div>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div className="h-2 rounded-full" style={{ width: `${index.value * 100}%`, backgroundColor: index.color }}></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default VegetationIndices;
