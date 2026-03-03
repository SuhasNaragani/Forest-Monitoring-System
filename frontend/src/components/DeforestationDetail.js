import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import axios from 'axios';

const DeforestationDetail = ({ onBack }) => {
  const [timeRange, setTimeRange] = useState('monthly');
  const [deforestationZones, setDeforestationZones] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/forest/deforestation')
      .then(res => setDeforestationZones(res.data))
      .catch(err => console.error(err));
  }, []);

  const weeklyData = [
    { week: 'Week 1', loss: 12.3, alert: 'low' },
    { week: 'Week 2', loss: 18.7, alert: 'moderate' },
    { week: 'Week 3', loss: 25.4, alert: 'high' },
    { week: 'Week 4', loss: 15.2, alert: 'moderate' }
  ];

  const monthlyData = [
    { month: 'Jan', loss: 45.2, recovery: 12.1 },
    { month: 'Feb', loss: 38.6, recovery: 15.3 },
    { month: 'Mar', loss: 52.1, recovery: 10.8 },
    { month: 'Apr', loss: 61.3, recovery: 8.5 },
    { month: 'May', loss: 48.9, recovery: 14.2 },
    { month: 'Jun', loss: 55.7, recovery: 11.6 }
  ];

  const yearlyData = [
    { year: '2019', loss: 520, recovery: 145 },
    { year: '2020', loss: 485, recovery: 168 },
    { year: '2021', loss: 612, recovery: 132 },
    { year: '2022', loss: 558, recovery: 156 },
    { year: '2023', loss: 490, recovery: 178 }
  ];

  const treeTypes = [
    { name: 'Oak', value: 35, color: '#22c55e' },
    { name: 'Pine', value: 28, color: '#3b82f6' },
    { name: 'Mahogany', value: 18, color: '#f59e0b' },
    { name: 'Teak', value: 12, color: '#ef4444' },
    { name: 'Others', value: 7, color: '#8b5cf6' }
  ];

  const redAlertAreas = [
    { id: 1, name: 'Amazon Sector 7', lat: -3.4653, lng: -62.2159, severity: 'critical', area: 45.2, timeToHeal: '8-12 years' },
    { id: 2, name: 'Northern Reserve', lat: -3.1190, lng: -60.0217, severity: 'high', area: 32.7, timeToHeal: '5-8 years' },
    { id: 3, name: 'Eastern Forest', lat: -2.9180, lng: -59.9542, severity: 'high', area: 28.1, timeToHeal: '6-9 years' }
  ];

  const getData = () => {
    if (timeRange === 'weekly') return weeklyData;
    if (timeRange === 'monthly') return monthlyData;
    return yearlyData;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-neon-green hover:text-white transition-colors mb-4"
        >
          <span className="text-2xl">←</span>
          <span className="text-lg">Back to Dashboard</span>
        </button>
        <div className="flex items-center space-x-4">
          <span className="text-6xl">📉</span>
          <div>
            <h1 className="text-4xl font-bold text-neon-green">Deforestation Analysis</h1>
            <p className="text-gray-400 mt-2">Comprehensive forest loss monitoring and recovery tracking</p>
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
              timeRange === range
                ? 'bg-neon-green/20 text-neon-green border border-neon-green/50'
                : 'bg-dark-card text-gray-400 hover:text-white'
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Deforestation Map */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/30"
        >
          <h3 className="text-xl font-semibold text-red-400 mb-4">🗺️ Deforestation Hotspots</h3>
          <div className="h-96 rounded-lg overflow-hidden">
            <MapContainer center={[-3.2, -61.5]} zoom={7} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
              {deforestationZones.map(zone => (
                <Circle
                  key={zone.id}
                  center={[zone.lat, zone.lng]}
                  radius={zone.area * 100}
                  pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.4 }}
                >
                  <Popup>
                    <div className="text-sm">
                      <h4 className="font-bold text-red-600">Deforestation Zone</h4>
                      <p>Severity: {zone.severity}</p>
                      <p>Area: {zone.area} km²</p>
                    </div>
                  </Popup>
                </Circle>
              ))}
            </MapContainer>
          </div>
        </motion.div>

        {/* Trend Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/30"
        >
          <h3 className="text-xl font-semibold text-red-400 mb-4">📊 Forest Loss vs Recovery</h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={getData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey={timeRange === 'weekly' ? 'week' : timeRange === 'monthly' ? 'month' : 'year'} stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #ef4444', borderRadius: '8px' }} />
              <Legend />
              <Area type="monotone" dataKey="loss" stroke="#ef4444" fill="rgba(239, 68, 68, 0.3)" name="Forest Loss (km²)" />
              {timeRange !== 'weekly' && (
                <Area type="monotone" dataKey="recovery" stroke="#22c55e" fill="rgba(34, 197, 94, 0.3)" name="Recovery (km²)" />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Tree Types Affected */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-orange-500/30"
        >
          <h3 className="text-xl font-semibold text-orange-400 mb-4">🌳 Tree Species Affected</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={treeTypes} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                {treeTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recovery Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-green-500/30"
        >
          <h3 className="text-xl font-semibold text-green-400 mb-4">⏱️ Estimated Recovery Time</h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-900/20 rounded-lg border border-green-500/30">
              <h4 className="font-semibold text-green-400 mb-2">Light Deforestation</h4>
              <p className="text-gray-300">Recovery: 3-5 years</p>
              <p className="text-sm text-gray-400">Natural regeneration possible</p>
            </div>
            <div className="p-4 bg-yellow-900/20 rounded-lg border border-yellow-500/30">
              <h4 className="font-semibold text-yellow-400 mb-2">Moderate Deforestation</h4>
              <p className="text-gray-300">Recovery: 5-8 years</p>
              <p className="text-sm text-gray-400">Requires reforestation efforts</p>
            </div>
            <div className="p-4 bg-red-900/20 rounded-lg border border-red-500/30">
              <h4 className="font-semibold text-red-400 mb-2">Severe Deforestation</h4>
              <p className="text-gray-300">Recovery: 8-15 years</p>
              <p className="text-sm text-gray-400">Intensive restoration needed</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Red Alert Areas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/50"
      >
        <h3 className="text-xl font-semibold text-red-400 mb-4">🚨 Critical Alert Areas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {redAlertAreas.map(area => (
            <div key={area.id} className="p-4 bg-red-900/20 rounded-lg border border-red-500/30">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-red-400">{area.name}</h4>
                <span className="px-2 py-1 bg-red-500/30 rounded text-xs uppercase">{area.severity}</span>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-gray-300">📍 Location: {area.lat.toFixed(3)}, {area.lng.toFixed(3)}</p>
                <p className="text-gray-300">📏 Area Lost: {area.area} km²</p>
                <p className="text-gray-300">⏱️ Recovery: {area.timeToHeal}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DeforestationDetail;
