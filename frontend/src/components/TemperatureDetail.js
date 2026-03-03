import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Circle } from 'react-leaflet';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const TemperatureDetail = ({ onBack }) => {
  const [timeRange, setTimeRange] = useState('monthly');

  const weeklyData = Array.from({ length: 7 }, (_, i) => ({
    day: `Day ${i + 1}`,
    temp: 22 + Math.random() * 8,
    humidity: 65 + Math.random() * 20
  }));

  const monthlyData = Array.from({ length: 30 }, (_, i) => ({
    date: `${i + 1}`,
    temp: 20 + Math.sin(i * 0.2) * 6 + Math.random() * 3,
    max: 25 + Math.sin(i * 0.2) * 5,
    min: 18 + Math.sin(i * 0.2) * 4
  }));

  const yearlyData = Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    temp: 22 + Math.sin(i * 0.5) * 5,
    avg: 24
  }));

  const heatZones = [
    { id: 1, lat: -3.2, lng: -61.8, temp: 32.5, risk: 'high' },
    { id: 2, lat: -3.5, lng: -62.1, temp: 28.3, risk: 'moderate' },
    { id: 3, lat: -2.9, lng: -60.5, temp: 35.1, risk: 'extreme' }
  ];

  const getData = () => {
    if (timeRange === 'weekly') return weeklyData;
    if (timeRange === 'monthly') return monthlyData;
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
          <span className="text-6xl">🌡️</span>
          <div>
            <h1 className="text-4xl font-bold text-yellow-400">Temperature Analysis</h1>
            <p className="text-gray-400 mt-2">Land Surface Temperature Monitoring & Climate Patterns</p>
          </div>
        </div>
      </motion.div>

      <div className="flex space-x-4 mb-6">
        {['weekly', 'monthly', 'yearly'].map(range => (
          <button key={range} onClick={() => setTimeRange(range)}
            className={`px-6 py-2 rounded-lg capitalize transition-all ${
              timeRange === range ? 'bg-yellow-400/20 text-yellow-400 border border-yellow-400/50' : 'bg-dark-card text-gray-400 hover:text-white'
            }`}>
            {range}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-yellow-500/30">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">🗺️ Heat Map</h3>
          <div className="h-96 rounded-lg overflow-hidden">
            <MapContainer center={[-3.2, -61.5]} zoom={7} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
              {heatZones.map(zone => (
                <Circle key={zone.id} center={[zone.lat, zone.lng]} radius={8000}
                  pathOptions={{
                    color: zone.risk === 'extreme' ? '#dc2626' : zone.risk === 'high' ? '#f59e0b' : '#fbbf24',
                    fillColor: zone.risk === 'extreme' ? '#dc2626' : zone.risk === 'high' ? '#f59e0b' : '#fbbf24',
                    fillOpacity: 0.5
                  }} />
              ))}
            </MapContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-yellow-500/30">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">📈 Temperature Trends</h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={getData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey={timeRange === 'weekly' ? 'day' : timeRange === 'monthly' ? 'date' : 'month'} stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #f59e0b', borderRadius: '8px' }} />
              <Legend />
              <Line type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={3} name="Temperature (°C)" />
              {timeRange === 'monthly' && (
                <>
                  <Line type="monotone" dataKey="max" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" name="Max" />
                  <Line type="monotone" dataKey="min" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" name="Min" />
                </>
              )}
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {[
          { label: 'Current Temp', value: '24.8°C', status: 'Normal', color: 'green' },
          { label: 'Heat Index', value: '28.3°C', status: 'Moderate', color: 'yellow' },
          { label: 'Fire Risk', value: '15.3%', status: 'Low', color: 'blue' }
        ].map((stat, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
            className={`bg-${stat.color}-900/20 border border-${stat.color}-500/30 rounded-lg p-6`}>
            <h4 className="text-gray-400 text-sm mb-2">{stat.label}</h4>
            <p className={`text-3xl font-bold text-${stat.color}-400 mb-1`}>{stat.value}</p>
            <p className="text-xs text-gray-400">{stat.status}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/30">
          <h3 className="text-xl font-semibold text-red-400 mb-4">🔥 Heat Alerts</h3>
          <div className="space-y-3">
            {[
              { zone: 'Northern Sector', temp: 35.1, alert: 'Extreme Heat', color: 'red' },
              { zone: 'Central Region', temp: 32.5, alert: 'High Temperature', color: 'orange' },
              { zone: 'Eastern Forest', temp: 28.3, alert: 'Moderate Heat', color: 'yellow' }
            ].map((alert, idx) => (
              <div key={idx} className={`p-4 bg-${alert.color}-900/20 rounded-lg border border-${alert.color}-500/30`}>
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className={`font-semibold text-${alert.color}-400`}>{alert.zone}</h4>
                    <p className="text-sm text-gray-300">{alert.alert}</p>
                  </div>
                  <span className={`text-2xl font-bold text-${alert.color}-400`}>{alert.temp}°C</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">📚 Temperature Impact</h3>
          <div className="space-y-4 text-gray-300 text-sm">
            <div>
              <h4 className="font-semibold text-white mb-2">Forest Health</h4>
              <p>High temperatures increase evapotranspiration, stressing trees and reducing growth rates.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Fire Risk</h4>
              <p>Temperatures above 30°C combined with low humidity significantly increase wildfire danger.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Climate Change</h4>
              <p>Rising temperatures indicate climate change impacts, affecting biodiversity and ecosystem balance.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TemperatureDetail;
