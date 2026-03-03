import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Analytics = () => {
  const [satelliteData, setSatelliteData] = useState(null);

  useEffect(() => {
    // Mock satellite data
    setSatelliteData({
      ndvi: Array.from({ length: 12 }, (_, i) => ({
        month: `Month ${i + 1}`,
        value: 0.6 + Math.random() * 0.3
      })),
      deforestationByType: [
        { name: 'Agriculture', value: 45, color: '#ef4444' },
        { name: 'Urban Expansion', value: 25, color: '#f59e0b' },
        { name: 'Mining', value: 20, color: '#8b5cf6' },
        { name: 'Natural Causes', value: 10, color: '#22c55e' }
      ]
    });
  }, []);

  if (!satelliteData) return <div className="text-center text-neon-green">Loading analytics...</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* NDVI Monthly Analysis */}
      <div className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 neon-border">
        <h2 className="text-xl font-semibold text-neon-green mb-4">📊 Monthly NDVI Analysis</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={satelliteData.ndvi}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1a1a2e', 
                border: '1px solid #22c55e',
                borderRadius: '8px'
              }} 
            />
            <Bar dataKey="value" fill="#22c55e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Deforestation Causes */}
      <div className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 neon-border">
        <h2 className="text-xl font-semibold text-red-400 mb-4">🔍 Deforestation Causes</h2>
        <div className="flex flex-col lg:flex-row items-center">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={satelliteData.deforestationByType}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {satelliteData.deforestationByType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="lg:ml-8 mt-4 lg:mt-0">
            {satelliteData.deforestationByType.map((item) => (
              <div key={item.name} className="flex items-center mb-3">
                <div 
                  className="w-4 h-4 rounded-full mr-3"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-white">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 neon-border">
        <h2 className="text-xl font-semibold text-neon-blue mb-4">🤖 AI Insights</h2>
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-4 bg-neon-green/10 rounded-lg border border-neon-green/30"
          >
            <p className="text-neon-green font-medium">✓ Forest recovery detected in Zone 3</p>
            <p className="text-sm text-gray-400 mt-1">NDVI increased by 15% over the last month</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/30"
          >
            <p className="text-yellow-400 font-medium">⚠ Potential drought stress in northern regions</p>
            <p className="text-sm text-gray-400 mt-1">Water stress index shows concerning trends</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-4 bg-red-500/10 rounded-lg border border-red-500/30"
          >
            <p className="text-red-400 font-medium">🚨 High deforestation risk predicted for next month</p>
            <p className="text-sm text-gray-400 mt-1">ML model confidence: 87%</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Analytics;