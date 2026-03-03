import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import axios from 'axios';

const Dashboard = () => {
  const [ndviData, setNdviData] = useState([]);
  const [anomalies, setAnomalies] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ndviResponse, anomaliesResponse] = await Promise.all([
          axios.get('http://localhost:5000/api/forest/ndvi'),
          axios.get('http://localhost:5000/api/gee/anomalies')
        ]);
        setNdviData(ndviResponse.data);
        setAnomalies(anomaliesResponse.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Fallback data
        setNdviData(Array.from({ length: 30 }, (_, i) => ({
          date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          value: 0.65 + Math.random() * 0.2
        })));
        setAnomalies([
          { id: 1, type: 'deforestation', confidence: 0.89, date: '2024-01-15' },
          { id: 2, type: 'fire', confidence: 0.76, date: '2024-01-12' }
        ]);
      }
    };

    fetchData();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      {/* NDVI Trend Chart */}
      <div className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 neon-border">
        <h2 className="text-xl font-semibold text-neon-green mb-4">🌿 NDVI Trend (30 Days)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={ndviData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1a1a2e', 
                border: '1px solid #22c55e',
                borderRadius: '8px'
              }} 
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#22c55e" 
              fill="rgba(34, 197, 94, 0.2)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Anomaly Alerts */}
      <div className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 neon-border">
        <h2 className="text-xl font-semibold text-red-400 mb-4">🚨 Recent Anomalies</h2>
        <div className="space-y-3">
          {anomalies.map((anomaly) => (
            <motion.div
              key={anomaly.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-3 bg-red-900/20 rounded-lg border border-red-500/30"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">
                  {anomaly.type === 'deforestation' ? '🪓' : 
                   anomaly.type === 'fire' ? '🔥' : '🌊'}
                </span>
                <div>
                  <p className="font-medium capitalize">{anomaly.type}</p>
                  <p className="text-sm text-gray-400">{anomaly.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">Confidence</p>
                <p className="font-bold text-red-400">{(anomaly.confidence * 100).toFixed(0)}%</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;