import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const PestDetail = ({ onBack }) => {
  const [timeRange, setTimeRange] = useState('monthly');

  const weeklyData = Array.from({ length: 4 }, (_, i) => ({
    week: `Week ${i + 1}`,
    infected: 8 + Math.random() * 8,
    treated: 5 + Math.random() * 5
  }));

  const monthlyData = Array.from({ length: 6 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i],
    infected: 10 + Math.random() * 15,
    treated: 8 + Math.random() * 10
  }));

  const yearlyData = Array.from({ length: 5 }, (_, i) => ({
    year: `${2019 + i}`,
    infected: 80 + Math.random() * 40,
    treated: 60 + Math.random() * 30
  }));

  const pestTypes = [
    { name: 'Bark Beetles', value: 35, color: '#ef4444' },
    { name: 'Leaf Miners', value: 25, color: '#f59e0b' },
    { name: 'Caterpillars', value: 20, color: '#eab308' },
    { name: 'Aphids', value: 12, color: '#84cc16' },
    { name: 'Others', value: 8, color: '#22c55e' }
  ];

  const infectionZones = [
    { id: 1, name: 'Zone A', lat: -3.3, lng: -61.7, severity: 'high', type: 'Bark Beetle', area: 15.2 },
    { id: 2, name: 'Zone B', lat: -2.9, lng: -60.8, severity: 'moderate', type: 'Leaf Miner', area: 8.7 },
    { id: 3, name: 'Zone C', lat: -3.6, lng: -62.2, severity: 'low', type: 'Caterpillar', area: 4.3 }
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
          <span className="text-6xl">🦠</span>
          <div>
            <h1 className="text-4xl font-bold text-yellow-400">Pest Infestation Analysis</h1>
            <p className="text-gray-400 mt-2">Forest pest monitoring and treatment tracking</p>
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
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">🗺️ Infection Zones</h3>
          <div className="h-96 rounded-lg overflow-hidden">
            <MapContainer center={[-3.2, -61.5]} zoom={7} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
              {infectionZones.map(zone => (
                <Circle key={zone.id} center={[zone.lat, zone.lng]} radius={zone.area * 500}
                  pathOptions={{
                    color: zone.severity === 'high' ? '#ef4444' : zone.severity === 'moderate' ? '#f59e0b' : '#eab308',
                    fillColor: zone.severity === 'high' ? '#ef4444' : zone.severity === 'moderate' ? '#f59e0b' : '#eab308',
                    fillOpacity: 0.4
                  }}>
                  <Popup>
                    <div className="text-sm">
                      <h4 className="font-bold">{zone.name}</h4>
                      <p>Type: {zone.type}</p>
                      <p>Severity: {zone.severity}</p>
                      <p>Area: {zone.area} km²</p>
                    </div>
                  </Popup>
                </Circle>
              ))}
            </MapContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-yellow-500/30">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">📊 Infection vs Treatment</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={getData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey={timeRange === 'weekly' ? 'week' : timeRange === 'monthly' ? 'month' : 'year'} stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #eab308', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="infected" fill="#ef4444" name="Infected Area (km²)" />
              <Bar dataKey="treated" fill="#22c55e" name="Treated Area (km²)" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-orange-500/30">
          <h3 className="text-xl font-semibold text-orange-400 mb-4">🐛 Pest Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pestTypes} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                {pestTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/30">
          <h3 className="text-xl font-semibold text-red-400 mb-4">⚠️ High Risk Areas</h3>
          <div className="space-y-3">
            {infectionZones.map(zone => (
              <div key={zone.id} className={`p-4 rounded-lg border ${
                zone.severity === 'high' ? 'bg-red-900/20 border-red-500/30' :
                zone.severity === 'moderate' ? 'bg-orange-900/20 border-orange-500/30' :
                'bg-yellow-900/20 border-yellow-500/30'
              }`}>
                <div className="flex justify-between items-center mb-2">
                  <h4 className={`font-bold ${
                    zone.severity === 'high' ? 'text-red-400' :
                    zone.severity === 'moderate' ? 'text-orange-400' : 'text-yellow-400'
                  }`}>{zone.name}</h4>
                  <span className="px-2 py-1 bg-black/30 rounded text-xs uppercase">{zone.severity}</span>
                </div>
                <p className="text-sm text-gray-300">Pest: {zone.type}</p>
                <p className="text-sm text-gray-300">Affected: {zone.area} km²</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">📚 Treatment Methods</h3>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="p-3 bg-blue-900/20 rounded-lg">
              <h4 className="font-semibold text-white mb-1">Biological Control</h4>
              <p className="text-xs">Natural predators and parasites</p>
            </div>
            <div className="p-3 bg-green-900/20 rounded-lg">
              <h4 className="font-semibold text-white mb-1">Chemical Treatment</h4>
              <p className="text-xs">Targeted pesticide application</p>
            </div>
            <div className="p-3 bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-white mb-1">Forest Management</h4>
              <p className="text-xs">Removal of infected trees</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-green-500/30">
          <h3 className="text-xl font-semibold text-green-400 mb-4">📈 Current Stats</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400">Total Affected</span>
                <span className="text-yellow-400 font-bold">12.3%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '12.3%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400">Under Treatment</span>
                <span className="text-blue-400 font-bold">8.7%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{ width: '8.7%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400">Recovered</span>
                <span className="text-green-400 font-bold">79.0%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: '79%' }}></div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
          <h3 className="text-xl font-semibold text-purple-400 mb-4">⏱️ Recovery Time</h3>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-green-900/20 rounded-lg border border-green-500/30">
              <h4 className="font-semibold text-green-400">Light Infestation</h4>
              <p className="text-gray-300">Recovery: 3-6 months</p>
            </div>
            <div className="p-3 bg-yellow-900/20 rounded-lg border border-yellow-500/30">
              <h4 className="font-semibold text-yellow-400">Moderate Infestation</h4>
              <p className="text-gray-300">Recovery: 6-12 months</p>
            </div>
            <div className="p-3 bg-red-900/20 rounded-lg border border-red-500/30">
              <h4 className="font-semibold text-red-400">Severe Infestation</h4>
              <p className="text-gray-300">Recovery: 1-2 years</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PestDetail;
