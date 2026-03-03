import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Circle, Marker, Popup } from 'react-leaflet';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const FireRiskDetail = ({ onBack }) => {
  const [timeRange, setTimeRange] = useState('monthly');

  const monthlyData = Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    risk: 10 + Math.sin(i * 0.5) * 15 + Math.random() * 10,
    incidents: Math.floor(Math.random() * 5)
  }));

  const riskZones = [
    { id: 1, lat: -3.1, lng: -61.2, risk: 'extreme', level: 85, temp: 38, humidity: 25 },
    { id: 2, lat: -3.5, lng: -62.0, risk: 'high', level: 65, temp: 34, humidity: 35 },
    { id: 3, lat: -2.8, lng: -60.5, risk: 'moderate', level: 45, temp: 30, humidity: 50 },
    { id: 4, lat: -3.3, lng: -61.8, risk: 'low', level: 20, temp: 26, humidity: 65 }
  ];

  const riskFactors = [
    { factor: 'Temperature', value: 85, color: '#ef4444' },
    { factor: 'Humidity', value: 35, color: '#3b82f6' },
    { factor: 'Wind Speed', value: 60, color: '#f59e0b' },
    { factor: 'Vegetation Dryness', value: 75, color: '#eab308' },
    { factor: 'Fuel Load', value: 55, color: '#f97316' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <button onClick={onBack} className="flex items-center space-x-2 text-neon-green hover:text-white transition-colors mb-4">
          <span className="text-2xl">←</span>
          <span className="text-lg">Back to Dashboard</span>
        </button>
        <div className="flex items-center space-x-4">
          <span className="text-6xl">🔥</span>
          <div>
            <h1 className="text-4xl font-bold text-red-400">Fire Risk Analysis</h1>
            <p className="text-gray-400 mt-2">Wildfire prediction and prevention monitoring</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Current Risk', value: '15.3%', status: 'Low', color: 'green' },
          { label: 'High Risk Zones', value: '3', status: 'Active', color: 'orange' },
          { label: 'Incidents (30d)', value: '2', status: 'Contained', color: 'blue' },
          { label: 'Alert Level', value: 'Moderate', status: 'Watch', color: 'yellow' }
        ].map((stat, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
            className={`bg-${stat.color}-900/20 border border-${stat.color}-500/30 rounded-lg p-4`}>
            <h4 className="text-gray-400 text-sm mb-1">{stat.label}</h4>
            <p className={`text-2xl font-bold text-${stat.color}-400`}>{stat.value}</p>
            <p className="text-xs text-gray-400 mt-1">{stat.status}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/30">
          <h3 className="text-xl font-semibold text-red-400 mb-4">🗺️ Fire Risk Zones</h3>
          <div className="h-96 rounded-lg overflow-hidden">
            <MapContainer center={[-3.2, -61.5]} zoom={7} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
              {riskZones.map(zone => (
                <Circle key={zone.id} center={[zone.lat, zone.lng]} radius={zone.level * 200}
                  pathOptions={{
                    color: zone.risk === 'extreme' ? '#dc2626' : zone.risk === 'high' ? '#f59e0b' : zone.risk === 'moderate' ? '#eab308' : '#22c55e',
                    fillColor: zone.risk === 'extreme' ? '#dc2626' : zone.risk === 'high' ? '#f59e0b' : zone.risk === 'moderate' ? '#eab308' : '#22c55e',
                    fillOpacity: 0.4
                  }}>
                  <Popup>
                    <div className="text-sm">
                      <h4 className="font-bold">Risk: {zone.risk}</h4>
                      <p>Level: {zone.level}%</p>
                      <p>Temp: {zone.temp}°C</p>
                      <p>Humidity: {zone.humidity}%</p>
                    </div>
                  </Popup>
                </Circle>
              ))}
            </MapContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-orange-500/30">
          <h3 className="text-xl font-semibold text-orange-400 mb-4">📈 Risk Trend</h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #ef4444', borderRadius: '8px' }} />
              <Area type="monotone" dataKey="risk" stroke="#ef4444" fill="url(#riskGrad)" strokeWidth={3} name="Fire Risk %" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-yellow-500/30">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">⚠️ Risk Factors</h3>
          <div className="space-y-4">
            {riskFactors.map((factor, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">{factor.factor}</span>
                  <span className="font-bold" style={{ color: factor.color }}>{factor.value}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div className="h-3 rounded-full transition-all" style={{ width: `${factor.value}%`, backgroundColor: factor.color }}></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">🚨 Prevention Measures</h3>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="p-3 bg-green-900/20 rounded-lg border border-green-500/30">
              <h4 className="font-semibold text-green-400 mb-1">✓ Firebreaks Maintained</h4>
              <p className="text-xs">45 km of cleared zones</p>
            </div>
            <div className="p-3 bg-blue-900/20 rounded-lg border border-blue-500/30">
              <h4 className="font-semibold text-blue-400 mb-1">✓ Water Sources Ready</h4>
              <p className="text-xs">12 access points active</p>
            </div>
            <div className="p-3 bg-purple-900/20 rounded-lg border border-purple-500/30">
              <h4 className="font-semibold text-purple-400 mb-1">✓ Monitoring Active</h4>
              <p className="text-xs">24/7 satellite surveillance</p>
            </div>
            <div className="p-3 bg-orange-900/20 rounded-lg border border-orange-500/30">
              <h4 className="font-semibold text-orange-400 mb-1">⚠ Controlled Burns</h4>
              <p className="text-xs">Scheduled for low-risk periods</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/30">
        <h3 className="text-xl font-semibold text-red-400 mb-4">📚 Fire Risk Levels</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { level: 'Low', range: '0-20%', color: 'green', desc: 'Minimal fire danger' },
            { level: 'Moderate', range: '20-40%', color: 'yellow', desc: 'Increased vigilance' },
            { level: 'High', range: '40-60%', color: 'orange', desc: 'Fire watch active' },
            { level: 'Very High', range: '60-80%', color: 'red', desc: 'Extreme caution' },
            { level: 'Extreme', range: '80-100%', color: 'red', desc: 'Critical danger' }
          ].map((level, idx) => (
            <div key={idx} className={`p-4 bg-${level.color}-900/20 rounded-lg border border-${level.color}-500/30`}>
              <h4 className={`font-bold text-${level.color}-400 mb-1`}>{level.level}</h4>
              <p className="text-sm text-gray-300 mb-1">{level.range}</p>
              <p className="text-xs text-gray-400">{level.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default FireRiskDetail;
