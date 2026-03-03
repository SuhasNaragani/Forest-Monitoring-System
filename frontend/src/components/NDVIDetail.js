import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Rectangle } from 'react-leaflet';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import axios from 'axios';

const NDVIDetail = ({ onBack }) => {
  const [timeRange, setTimeRange] = useState('monthly');
  const [ndviData, setNdviData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/forest/ndvi')
      .then(res => setNdviData(res.data.data || res.data))
      .catch(err => console.error(err));
  }, []);

  const weeklyData = Array.from({ length: 4 }, (_, i) => ({
    week: `Week ${i + 1}`,
    ndvi: 0.65 + Math.random() * 0.15,
    health: 0.7 + Math.random() * 0.2
  }));

  const yearlyData = Array.from({ length: 5 }, (_, i) => ({
    year: `${2019 + i}`,
    ndvi: 0.68 + Math.random() * 0.1,
    trend: 0.65 + i * 0.02
  }));

  const healthZones = [
    { zone: 'Zone A', ndvi: 0.82, status: 'Excellent', color: '#22c55e', bounds: [[-3.5, -62.5], [-3.0, -62.0]] },
    { zone: 'Zone B', ndvi: 0.71, status: 'Good', color: '#84cc16', bounds: [[-3.0, -62.0], [-2.5, -61.5]] },
    { zone: 'Zone C', ndvi: 0.58, status: 'Moderate', color: '#f59e0b', bounds: [[-2.5, -61.5], [-2.0, -61.0]] },
    { zone: 'Zone D', ndvi: 0.42, status: 'Poor', color: '#ef4444', bounds: [[-3.5, -61.0], [-3.0, -60.5]] }
  ];

  const getData = () => {
    if (timeRange === 'weekly') return weeklyData;
    if (timeRange === 'monthly') return ndviData;
    return yearlyData;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <button onClick={onBack} className="flex items-center space-x-2 text-neon-green hover:text-white transition-colors mb-4">
          <span className="text-2xl">←</span>
          <span className="text-lg">Back to Dashboard</span>
        </button>
        <div className="flex items-center space-x-4">
          <span className="text-6xl">🌿</span>
          <div>
            <h1 className="text-4xl font-bold text-neon-green">NDVI Analysis</h1>
            <p className="text-gray-400 mt-2">Normalized Difference Vegetation Index - Forest Health Monitoring</p>
          </div>
        </div>
      </motion.div>

      {/* Time Range Selector */}
      <div className="flex space-x-4 mb-6">
        {['weekly', 'monthly', 'yearly'].map(range => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-6 py-2 rounded-lg capitalize transition-all ${
              timeRange === range ? 'bg-neon-green/20 text-neon-green border border-neon-green/50' : 'bg-dark-card text-gray-400 hover:text-white'
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* NDVI Map */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-green-500/30">
          <h3 className="text-xl font-semibold text-green-400 mb-4">🗺️ NDVI Health Zones</h3>
          <div className="h-96 rounded-lg overflow-hidden mb-4">
            <MapContainer center={[-3.0, -61.5]} zoom={7} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
              {healthZones.map((zone, idx) => (
                <Rectangle key={idx} bounds={zone.bounds} pathOptions={{ color: zone.color, fillColor: zone.color, fillOpacity: 0.4 }} />
              ))}
            </MapContainer>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {healthZones.map((zone, idx) => (
              <div key={idx} className="p-2 bg-dark-bg/50 rounded flex items-center justify-between">
                <span className="text-sm text-gray-300">{zone.zone}</span>
                <span className="text-sm font-bold" style={{ color: zone.color }}>{zone.ndvi}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* NDVI Trend */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-green-500/30">
          <h3 className="text-xl font-semibold text-green-400 mb-4">📈 NDVI Trend Analysis</h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={getData()}>
              <defs>
                <linearGradient id="ndviGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey={timeRange === 'weekly' ? 'week' : timeRange === 'monthly' ? 'date' : 'year'} stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" domain={[0, 1]} />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #22c55e', borderRadius: '8px' }} />
              <Area type="monotone" dataKey={timeRange === 'yearly' ? 'ndvi' : 'value'} stroke="#22c55e" fill="url(#ndviGrad)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Health Categories */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { range: '0.8 - 1.0', label: 'Excellent', color: 'green', desc: 'Dense healthy vegetation' },
          { range: '0.6 - 0.8', label: 'Good', color: 'lime', desc: 'Healthy forest cover' },
          { range: '0.4 - 0.6', label: 'Moderate', color: 'yellow', desc: 'Sparse vegetation' },
          { range: '0.0 - 0.4', label: 'Poor', color: 'red', desc: 'Stressed or bare land' }
        ].map((cat, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
            className={`bg-${cat.color}-900/20 border border-${cat.color}-500/30 rounded-lg p-4`}>
            <h4 className={`text-${cat.color}-400 font-bold mb-2`}>{cat.label}</h4>
            <p className="text-gray-300 text-sm mb-1">Range: {cat.range}</p>
            <p className="text-gray-400 text-xs">{cat.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Detailed Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">📚 Understanding NDVI</h3>
          <div className="space-y-4 text-gray-300">
            <div>
              <h4 className="font-semibold text-white mb-2">What is NDVI?</h4>
              <p className="text-sm">NDVI measures vegetation health using satellite imagery. It ranges from -1 to +1, with higher values indicating healthier, denser vegetation.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">How it works</h4>
              <p className="text-sm">NDVI = (NIR - Red) / (NIR + Red)</p>
              <p className="text-xs text-gray-400 mt-1">Near-infrared light is strongly reflected by healthy vegetation, while red light is absorbed.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Applications</h4>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li>Forest health monitoring</li>
                <li>Drought detection</li>
                <li>Agricultural assessment</li>
                <li>Climate change studies</li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
          <h3 className="text-xl font-semibold text-purple-400 mb-4">📊 Current Statistics</h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-900/20 rounded-lg border border-green-500/30">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Average NDVI</span>
                <span className="text-2xl font-bold text-green-400">0.72</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">Healthy vegetation range</p>
            </div>
            <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-500/30">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Coverage Area</span>
                <span className="text-2xl font-bold text-blue-400">2,847 km²</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">Total monitored area</p>
            </div>
            <div className="p-4 bg-yellow-900/20 rounded-lg border border-yellow-500/30">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Trend</span>
                <span className="text-2xl font-bold text-yellow-400">+2.3%</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">Improvement over last month</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NDVIDetail;
