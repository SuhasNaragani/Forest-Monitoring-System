import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, RadialBarChart, RadialBar } from 'recharts';
import Earth3D from './Earth3D';
import AdvancedMap from './AdvancedMap';
import VegetationForestHealth from './categories/VegetationForestHealth';
import FireHeatClimate from './categories/FireHeatClimate';
import WaterSoilHealth from './categories/WaterSoilHealth';
import AirAtmosphere from './categories/AirAtmosphere';
import DeforestationLandUse from './categories/DeforestationLandUse';
import PestDisease from './categories/PestDisease';
import TopographyTerrain from './categories/TopographyTerrain';
import BiodiversityWildlife from './categories/BiodiversityWildlife';
import SocioEconomic from './categories/SocioEconomic';
import ClimateTrends from './categories/ClimateTrends';
import axios from 'axios';

const AnimatedCounter = ({ value, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseFloat(value) || 0;
    const increment = end / (duration * 60);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <span className="font-bold text-2xl">
      {count.toFixed(1)}{suffix}
    </span>
  );
};

const GlowingCard = ({ children, className = '', glowColor = 'neon-green', onClick }) => (
  <motion.div
    whileHover={{ scale: 1.02, boxShadow: `0 0 30px rgba(34, 197, 94, 0.4)` }}
    onClick={onClick}
    className={`bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 neon-border hover:glow transition-all duration-300 ${onClick ? 'cursor-pointer' : ''} ${className}`}
  >
    {children}
  </motion.div>
);

const FuturisticDashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [ndviData, setNdviData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('overview');
  const [categoryPage, setCategoryPage] = useState(null);

  useEffect(() => {
    // Amazon Forest specific data
    setMetrics({
      coverage: 5500000, // Amazon forest area in km²
      deforestation: -0.8, // Annual deforestation rate
      ndvi: 0.78, // Healthy vegetation index
      waterLevel: 72.3,
      temperature: 26.5, // Average Amazon temperature
      humidity: 85.2, // High humidity typical of rainforest
      ph: 6.2, // Slightly acidic soil
      pestAffected: 8.7
    });
    
    // Generate Amazon-specific NDVI data
    setNdviData(Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      value: 0.70 + Math.sin(i * 0.2) * 0.08 + Math.random() * 0.05 // Amazon typical NDVI range
    })));
    
    // Amazon-specific alerts
    setAlerts([
      { id: 1, lat: -3.2, lng: -60.8, type: 'deforestation', confidence: 0.92, date: '2024-01-15', location: 'Rondônia' },
      { id: 2, lat: -2.1, lng: -59.3, type: 'fire', confidence: 0.84, date: '2024-01-12', location: 'Amazonas' },
      { id: 3, lat: -4.5, lng: -61.2, type: 'illegal_logging', confidence: 0.76, date: '2024-01-10', location: 'Acre' }
    ]);
    
    setLoading(false);
  }, []);

  const categories = [
    { id: 'vegetation', name: 'Vegetation & Forest', icon: '▲' },
    { id: 'fire', name: 'Fire & Climate', icon: '●' },
    { id: 'water', name: 'Water & Soil', icon: '◆' },
    { id: 'air', name: 'Air Quality', icon: '■' },
    { id: 'deforestation', name: 'Deforestation', icon: '▼' },
    { id: 'pest', name: 'Pest & Disease', icon: '◉' },
    { id: 'topography', name: 'Topography', icon: '▣' },
    { id: 'biodiversity', name: 'Biodiversity', icon: '◈' },
    { id: 'socioeconomic', name: 'Socio-Economic', icon: '◐' },
    { id: 'climate', name: 'Climate Trends', icon: '◎' }
  ];

  if (!metrics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-bg to-dark-card flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-neon-green border-t-transparent rounded-full"
        />
      </div>
    );
  }

  // Show category pages
  if (categoryPage === 'vegetation') return <VegetationForestHealth onBack={() => setCategoryPage(null)} onCategoryChange={setCategoryPage} />;
  if (categoryPage === 'fire') return <FireHeatClimate onBack={() => setCategoryPage(null)} onCategoryChange={setCategoryPage} />;
  if (categoryPage === 'water') return <WaterSoilHealth onBack={() => setCategoryPage(null)} onCategoryChange={setCategoryPage} />;
  if (categoryPage === 'air') return <AirAtmosphere onBack={() => setCategoryPage(null)} onCategoryChange={setCategoryPage} />;
  if (categoryPage === 'deforestation') return <DeforestationLandUse onBack={() => setCategoryPage(null)} onCategoryChange={setCategoryPage} />;
  if (categoryPage === 'pest') return <PestDisease onBack={() => setCategoryPage(null)} onCategoryChange={setCategoryPage} />;
  if (categoryPage === 'topography') return <TopographyTerrain onBack={() => setCategoryPage(null)} onCategoryChange={setCategoryPage} />;
  if (categoryPage === 'biodiversity') return <BiodiversityWildlife onBack={() => setCategoryPage(null)} onCategoryChange={setCategoryPage} />;
  if (categoryPage === 'socioeconomic') return <SocioEconomic onBack={() => setCategoryPage(null)} onCategoryChange={setCategoryPage} />;
  if (categoryPage === 'climate') return <ClimateTrends onBack={() => setCategoryPage(null)} onCategoryChange={setCategoryPage} />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b-2 border-neon-green/30 shadow-2xl sticky top-0 z-50"
      >
        <div className="max-w-full px-4">
          <div className="flex items-center justify-center py-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-neon-green to-neon-blue rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white tracking-wide">ECOWATCH</h1>
                <p className="text-xs text-gray-400">Amazon Forest Monitoring</p>
              </div>
            </div>
          </div>

          <nav className="flex items-center justify-center space-x-1 pb-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoryPage(cat.id)}
                className="px-3 py-1.5 rounded text-xs font-medium transition-all whitespace-nowrap bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700"
              >
                <span className="mr-1.5 text-sm">{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </nav>
        </div>
      </motion.header>

      <main className="container mx-auto p-6">
        <AnimatePresence mode="wait">
          {true && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Hero Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <GlowingCard onClick={() => setCategoryPage('vegetation')}>
                  <div className="text-center">
                    <div className="text-4xl mb-2 font-bold text-neon-green">🌳</div>
                    <p className="text-gray-400 text-sm mb-2">Amazon Coverage</p>
                    <AnimatedCounter value={5.5} suffix="M km²" />
                    <p className="text-xs text-neon-green mt-2">Click for details</p>
                  </div>
                </GlowingCard>

                <GlowingCard glowColor="red-500" onClick={() => setCategoryPage('deforestation')}>
                  <div className="text-center">
                    <div className="text-4xl mb-2 font-bold text-red-400">▼</div>
                    <p className="text-gray-400 text-sm mb-2">Deforestation</p>
                    <AnimatedCounter value={metrics.deforestation} suffix="%" />
                    <p className="text-xs text-red-400 mt-2">Click for details</p>
                  </div>
                </GlowingCard>

                <GlowingCard glowColor="neon-blue" onClick={() => setCategoryPage('vegetation')}>
                  <div className="text-center">
                    <div className="text-4xl mb-2 font-bold text-neon-blue">◆</div>
                    <p className="text-gray-400 text-sm mb-2">NDVI Index</p>
                    <AnimatedCounter value={metrics.ndvi} />
                    <p className="text-xs text-neon-blue mt-2">Click for details</p>
                  </div>
                </GlowingCard>

                <GlowingCard glowColor="yellow-400" onClick={() => setCategoryPage('fire')}>
                  <div className="text-center">
                    <div className="text-4xl mb-2 font-bold text-yellow-400">●</div>
                    <p className="text-gray-400 text-sm mb-2">Temperature</p>
                    <AnimatedCounter value={metrics.temperature} suffix="°C" />
                    <p className="text-xs text-yellow-400 mt-2">Click for details</p>
                  </div>
                </GlowingCard>
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* 3D Earth */}
                <GlowingCard>
                  <h3 className="text-xl font-semibold text-neon-green mb-4">Global View</h3>
                  <Earth3D />
                </GlowingCard>

                {/* NDVI Trend */}
                <GlowingCard className="lg:col-span-2">
                  <h3 className="text-xl font-semibold text-neon-green mb-4">Vegetation Health Trend</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={ndviData}>
                      <defs>
                        <linearGradient id="ndviGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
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
                        fillOpacity={1}
                        fill="url(#ndviGradient)"
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </GlowingCard>
              </div>

              {/* Advanced Map */}
              <GlowingCard>
                <h3 className="text-xl font-semibold text-neon-green mb-4">Interactive Forest Map</h3>
                <AdvancedMap />
              </GlowingCard>

              {/* Alerts */}
              <GlowingCard glowColor="red-400">
                <h3 className="text-xl font-semibold text-red-400 mb-4">Critical Alerts</h3>
                <div className="space-y-3">
                  {alerts.map((alert, index) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-red-900/20 rounded-lg border border-red-500/30"
                    >
                      <div className="flex items-center space-x-3">
                        <motion.span
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-2xl font-bold"
                          style={{ color: alert.type === 'deforestation' ? '#ef4444' : alert.type === 'fire' ? '#f59e0b' : '#3b82f6' }}
                        >
                          {alert.type === 'deforestation' ? '▼' : 
                           alert.type === 'fire' ? '●' : '◆'}
                        </motion.span>
                        <div>
                          <p className="font-medium capitalize text-red-400">{alert.type.replace('_', ' ')} Detected</p>
                          <p className="text-sm text-gray-400">{alert.location} - {alert.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-400">Confidence</p>
                        <p className="font-bold text-red-400">{(alert.confidence * 100).toFixed(0)}%</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlowingCard>
            </motion.div>
          )}

          {false && (
            <motion.div
              key="forest"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlowingCard>
                  <div className="text-center">
                    <div className="text-4xl mb-2">🌲</div>
                    <p className="text-gray-400 text-sm mb-2">Forest Coverage</p>
                    <AnimatedCounter value={metrics.coverage} suffix=" km²" />
                    <p className="text-xs text-gray-500 mt-2">+2.1% from last month</p>
                  </div>
                </GlowingCard>
                <GlowingCard>
                  <div className="text-center">
                    <div className="text-4xl mb-2">🌿</div>
                    <p className="text-gray-400 text-sm mb-2">NDVI Health</p>
                    <AnimatedCounter value={metrics.ndvi} />
                    <p className="text-xs text-neon-green mt-2">ℹ️ Click for details</p>
                  </div>
                </GlowingCard>
                <GlowingCard>
                  <div className="text-center">
                    <div className="text-4xl mb-2">🦠</div>
                    <p className="text-gray-400 text-sm mb-2">Pest Affected</p>
                    <AnimatedCounter value={metrics.pestAffected || 12.3} suffix="%" />
                    <p className="text-xs text-yellow-400 mt-2">ℹ️ Click for details</p>
                  </div>
                </GlowingCard>
              </div>

              <GlowingCard>
                <h3 className="text-xl font-semibold text-neon-green mb-4">🌳 Forest Health Analysis</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={ndviData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="date" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #22c55e', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="value" stroke="#22c55e" fill="rgba(34, 197, 94, 0.2)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </GlowingCard>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <GlowingCard>
                  <h3 className="text-xl font-semibold text-neon-green mb-4">🌍 Global Forest Status</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-neon-green/10 rounded-lg">
                      <span>Amazon Rainforest</span>
                      <span className="text-neon-green font-bold">78% Healthy</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-yellow-500/10 rounded-lg">
                      <span>Congo Basin</span>
                      <span className="text-yellow-400 font-bold">65% Moderate</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-red-500/10 rounded-lg">
                      <span>Southeast Asia</span>
                      <span className="text-red-400 font-bold">42% At Risk</span>
                    </div>
                  </div>
                </GlowingCard>

                <GlowingCard>
                  <h3 className="text-xl font-semibold text-neon-blue mb-4">💧 Water & Soil Health</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Water Level:</span>
                      <span className="text-neon-blue font-bold">{metrics.waterLevel || 68.4}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Soil pH:</span>
                      <span className="text-purple-400 font-bold">{metrics.ph || 6.8}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Humidity:</span>
                      <span className="text-neon-blue font-bold">{metrics.humidity || 76.2}%</span>
                    </div>
                  </div>
                </GlowingCard>
              </div>
            </motion.div>
          )}

          {false && (
            <motion.div
              key="climate"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <GlowingCard glowColor="yellow-400">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🌡️</div>
                    <p className="text-gray-400 text-sm mb-2">Temperature</p>
                    <AnimatedCounter value={metrics.temperature} suffix="°C" />
                    <p className="text-xs text-yellow-400 mt-2">ℹ️ Click for details</p>
                  </div>
                </GlowingCard>
                <GlowingCard glowColor="neon-blue">
                  <div className="text-center">
                    <div className="text-4xl mb-2">💨</div>
                    <p className="text-gray-400 text-sm mb-2">Humidity</p>
                    <AnimatedCounter value={metrics.humidity || 76.2} suffix="%" />
                  </div>
                </GlowingCard>
                <GlowingCard glowColor="purple-400">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🧪</div>
                    <p className="text-gray-400 text-sm mb-2">Soil pH</p>
                    <AnimatedCounter value={metrics.ph || 6.8} />
                  </div>
                </GlowingCard>
                <GlowingCard glowColor="red-400">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🔥</div>
                    <p className="text-gray-400 text-sm mb-2">Fire Risk</p>
                    <AnimatedCounter value={15.3} suffix="%" />
                    <p className="text-xs text-red-400 mt-2">ℹ️ Click for details</p>
                  </div>
                </GlowingCard>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <GlowingCard>
                  <h3 className="text-xl font-semibold text-yellow-400 mb-4">🌡️ Temperature Trends</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={ndviData.map((item, i) => ({ ...item, temp: 20 + Math.sin(i * 0.5) * 8 + Math.random() * 4 }))}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #f59e0b', borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={3} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </GlowingCard>

                <GlowingCard>
                  <h3 className="text-xl font-semibold text-neon-blue mb-4">💧 Precipitation Data</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={ndviData.map((item, i) => ({ ...item, rain: Math.max(0, 50 + Math.sin(i * 0.3) * 30 + Math.random() * 20) }))}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #3b82f6', borderRadius: '8px' }} />
                      <Area type="monotone" dataKey="rain" stroke="#3b82f6" fill="rgba(59, 130, 246, 0.2)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </GlowingCard>
              </div>

              <GlowingCard glowColor="red-400">
                <h3 className="text-xl font-semibold text-red-400 mb-4">🔥 Climate Alerts</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-red-900/20 rounded-lg border border-red-500/30">
                    <h4 className="font-semibold text-red-400 mb-2">🌡️ Heat Wave Warning</h4>
                    <p className="text-sm text-gray-300">Temperatures 8°C above average in northern regions</p>
                    <p className="text-xs text-gray-500 mt-2">Risk Level: High</p>
                  </div>
                  <div className="p-4 bg-yellow-900/20 rounded-lg border border-yellow-500/30">
                    <h4 className="font-semibold text-yellow-400 mb-2">🌧️ Drought Conditions</h4>
                    <p className="text-sm text-gray-300">Rainfall 40% below seasonal average</p>
                    <p className="text-xs text-gray-500 mt-2">Risk Level: Moderate</p>
                  </div>
                </div>
              </GlowingCard>
            </motion.div>
          )}

          {false && (
            <motion.div
              key="analysis"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <GlowingCard>
                  <h3 className="text-xl font-semibold text-neon-green mb-4">📊 NDVI Analysis</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={ndviData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #22c55e', borderRadius: '8px' }} />
                      <Area type="monotone" dataKey="value" stroke="#22c55e" fill="rgba(34, 197, 94, 0.2)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </GlowingCard>

                <GlowingCard>
                  <h3 className="text-xl font-semibold text-neon-blue mb-4">🤖 AI Predictions</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-neon-green/10 rounded-lg border border-neon-green/30">
                      <h4 className="font-semibold text-neon-green mb-2">✅ Forest Recovery</h4>
                      <p className="text-sm text-gray-300">Zone 3 showing 15% vegetation increase</p>
                      <p className="text-xs text-gray-500 mt-1">Confidence: 89%</p>
                    </div>
                    <div className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/30">
                      <h4 className="font-semibold text-yellow-400 mb-2">⚠️ Drought Risk</h4>
                      <p className="text-sm text-gray-300">Northern regions at risk next month</p>
                      <p className="text-xs text-gray-500 mt-1">Confidence: 76%</p>
                    </div>
                    <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/30">
                      <h4 className="font-semibold text-red-400 mb-2">🚨 Deforestation Alert</h4>
                      <p className="text-sm text-gray-300">High risk area detected in sector 7</p>
                      <p className="text-xs text-gray-500 mt-1">Confidence: 92%</p>
                    </div>
                  </div>
                </GlowingCard>
              </div>

              <GlowingCard>
                <h3 className="text-xl font-semibold text-purple-400 mb-4">📈 Comparative Analysis</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-dark-bg/50 rounded-lg">
                    <h4 className="text-lg font-semibold text-neon-green mb-2">This Month</h4>
                    <p className="text-3xl font-bold text-neon-green">+2.1%</p>
                    <p className="text-sm text-gray-400">Forest Growth</p>
                  </div>
                  <div className="text-center p-4 bg-dark-bg/50 rounded-lg">
                    <h4 className="text-lg font-semibold text-yellow-400 mb-2">Last Month</h4>
                    <p className="text-3xl font-bold text-yellow-400">-0.8%</p>
                    <p className="text-sm text-gray-400">Slight Decline</p>
                  </div>
                  <div className="text-center p-4 bg-dark-bg/50 rounded-lg">
                    <h4 className="text-lg font-semibold text-neon-blue mb-2">Yearly Trend</h4>
                    <p className="text-3xl font-bold text-neon-blue">+5.7%</p>
                    <p className="text-sm text-gray-400">Overall Growth</p>
                  </div>
                </div>
              </GlowingCard>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <GlowingCard>
                  <h3 className="text-xl font-semibold text-red-400 mb-4">🔍 Threat Analysis</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-red-900/20 rounded-lg">
                      <span>Deforestation Risk</span>
                      <span className="text-red-400 font-bold">High</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-orange-900/20 rounded-lg">
                      <span>Fire Danger</span>
                      <span className="text-orange-400 font-bold">Moderate</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-yellow-900/20 rounded-lg">
                      <span>Pest Infestation</span>
                      <span className="text-yellow-400 font-bold">Low</span>
                    </div>
                  </div>
                </GlowingCard>

                <GlowingCard>
                  <h3 className="text-xl font-semibold text-neon-green mb-4">🌱 Conservation Impact</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-neon-green/10 rounded-lg">
                      <span>CO₂ Absorbed</span>
                      <span className="text-neon-green font-bold">2.4M tons</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-neon-blue/10 rounded-lg">
                      <span>Oxygen Produced</span>
                      <span className="text-neon-blue font-bold">1.8M tons</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-purple-500/10 rounded-lg">
                      <span>Biodiversity Index</span>
                      <span className="text-purple-400 font-bold">87%</span>
                    </div>
                  </div>
                </GlowingCard>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default FuturisticDashboard;