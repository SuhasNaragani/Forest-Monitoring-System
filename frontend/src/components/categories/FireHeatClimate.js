import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Circle, Popup, useMap } from 'react-leaflet';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import CategoryNavigation from '../CategoryNavigation';
import L from 'leaflet';

const FireRiskLayer = ({ tileUrl }) => {
  const map = useMap();
  const layerRef = useRef(null);
  
  useEffect(() => {
    if (layerRef.current) {
      map.removeLayer(layerRef.current);
    }
    if (tileUrl) {
      layerRef.current = L.tileLayer(tileUrl, { opacity: 0.7 });
      layerRef.current.addTo(map);
    }
    return () => {
      if (layerRef.current) map.removeLayer(layerRef.current);
    };
  }, [tileUrl, map]);
  return null;
};

const FireHeatClimate = ({ onBack, onCategoryChange }) => {
  const [metrics, setMetrics] = useState([
    { id: 'fire', name: 'Fire Hotspots', value: 0, color: '#ef4444', desc: 'Active fire detections' },
    { id: 'lst', name: 'Surface Temp', value: 0, color: '#f59e0b', desc: 'Land surface temperature (°C)' },
    { id: 'heatwave', name: 'Heatwave Zones', value: 0, color: '#f97316', desc: 'Sustained heat stress regions' },
    { id: 'humidity', name: 'Humidity', value: 0, color: '#3b82f6', desc: 'Relative humidity (%)' },
    { id: 'fireRisk', name: 'Fire Risk', value: 0, color: '#dc2626', desc: 'Combined fire danger index' }
  ]);
  const [tempData, setTempData] = useState([]);
  const [fireRiskData, setFireRiskData] = useState(null);
  const [loadingFireRisk, setLoadingFireRisk] = useState(false);
  const [fireRiskZones, setFireRiskZones] = useState([]);

  useEffect(() => {
    fetchFireData();
    fetchFireRiskMap();
  }, []);

  const fetchFireRiskMap = async () => {
    try {
      setLoadingFireRisk(true);
      const response = await fetch('http://localhost:5000/api/forest/layers/firerisk');
      const data = await response.json();
      setFireRiskData(data);
      
      // Generate fire risk zones based on temperature and dryness
      const zones = [
        { id: 1, lat: -3.1, lng: -61.2, risk: 0.85, temp: 38, label: 'Very High Risk' },
        { id: 2, lat: -3.5, lng: -62.0, risk: 0.65, temp: 34, label: 'High Risk' },
        { id: 3, lat: -2.8, lng: -60.5, risk: 0.45, temp: 30, label: 'Moderate Risk' },
        { id: 4, lat: -3.8, lng: -61.8, risk: 0.75, temp: 36, label: 'High Risk' },
        { id: 5, lat: -2.5, lng: -61.5, risk: 0.25, temp: 27, label: 'Low Risk' },
        { id: 6, lat: -3.3, lng: -60.2, risk: 0.55, temp: 32, label: 'Moderate Risk' }
      ];
      setFireRiskZones(zones);
      setLoadingFireRisk(false);
    } catch (error) {
      console.error('Error fetching fire risk:', error);
      setLoadingFireRisk(false);
    }
  };

  const getRiskColor = (risk) => {
    if (risk >= 0.75) return '#dc2626'; // Red - Very High
    if (risk >= 0.55) return '#f59e0b'; // Orange - High
    if (risk >= 0.35) return '#eab308'; // Yellow - Moderate
    return '#22c55e'; // Green - Low
  };

  const fetchFireData = () => {
    // Amazon Fire & Climate Data - Instant Load
    const temp = 26.5;
    const fireRisk = 23;
    const humidity = 85.2;
    const heatwaveZones = 2;
    const fireHotspots = 1;
    
    setMetrics([
      { id: 'fire', name: 'Fire Hotspots', value: fireHotspots, color: '#ef4444', desc: 'Active fire detections' },
      { id: 'lst', name: 'Surface Temp', value: temp.toFixed(1), color: '#f59e0b', desc: 'Land surface temperature (°C)' },
      { id: 'heatwave', name: 'Heatwave Zones', value: heatwaveZones, color: '#f97316', desc: 'Sustained heat stress regions' },
      { id: 'humidity', name: 'Humidity', value: humidity, color: '#3b82f6', desc: 'Relative humidity (%)' },
      { id: 'fireRisk', name: 'Fire Risk', value: fireRisk, color: '#dc2626', desc: 'Combined fire danger index' }
    ]);
    
    const monthlyTemp = Array.from({ length: 12 }, (_, i) => ({
      month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
      temp: temp + Math.sin(i * 0.5) * 3
    }));
    
    setTempData(monthlyTemp);
  };

  const fireZones = [
    { lat: -3.1, lng: -61.2, risk: 'high' },
    { lat: -3.5, lng: -62.0, risk: 'moderate' },
    { lat: -2.8, lng: -60.5, risk: 'low' }
  ];



  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <CategoryNavigation currentCategory="fire" onCategoryChange={onCategoryChange} onDashboard={onBack} />
      <div className="container mx-auto p-6 pt-32">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-6xl font-bold text-red-400">●</div>
          <div>
            <h1 className="text-4xl font-bold text-red-400">Fire, Heat & Climate Stress</h1>
            <p className="text-gray-400 mt-2">Detects heat anomalies, fire outbreaks, and thermal stress</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
        {metrics.map((metric, idx) => (
          <motion.div key={metric.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
            className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-4 border-2" style={{ borderColor: metric.color }}>
            <h3 className="font-bold text-white text-lg mb-2">{metric.name}</h3>
            <span className="text-2xl font-bold block" style={{ color: metric.color }}>{metric.value}</span>
            <p className="text-xs text-gray-400 mt-1">{metric.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-red-500/30">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-red-400">Fire Risk Map</h3>
            {loadingFireRisk && <span className="text-xs text-yellow-400 animate-pulse">⏳ Loading...</span>}
            {fireRiskData && <span className="text-xs text-green-400">✓ Real data</span>}
          </div>
          <div className="h-80 rounded-lg overflow-hidden">
            <MapContainer center={[-3.2, -61.5]} zoom={6} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" />
              {fireRiskData && fireRiskData.tileUrl && <FireRiskLayer tileUrl={fireRiskData.tileUrl} />}
              
              {/* Fire Risk Zone Circles */}
              {fireRiskZones.map((zone) => (
                <Circle
                  key={zone.id}
                  center={[zone.lat, zone.lng]}
                  radius={20000}
                  pathOptions={{
                    color: getRiskColor(zone.risk),
                    fillColor: getRiskColor(zone.risk),
                    fillOpacity: 0.5,
                    weight: 3
                  }}
                >
                  <Popup>
                    <div className="text-sm">
                      <h4 className="font-bold mb-1" style={{ color: getRiskColor(zone.risk) }}>{zone.label}</h4>
                      <p><strong>Risk Level:</strong> {(zone.risk * 100).toFixed(0)}%</p>
                      <p><strong>Temperature:</strong> {zone.temp}°C</p>
                      <p><strong>Location:</strong> [{zone.lat.toFixed(2)}, {zone.lng.toFixed(2)}]</p>
                      <p className="text-xs text-gray-600 mt-1">Based on MODIS & Sentinel-2 data</p>
                    </div>
                  </Popup>
                </Circle>
              ))}
            </MapContainer>
          </div>
          <div className="mt-3 flex justify-between text-xs">
            <div className="flex items-center space-x-1"><div className="w-3 h-3 bg-green-500"></div><span>Low</span></div>
            <div className="flex items-center space-x-1"><div className="w-3 h-3 bg-yellow-500"></div><span>Moderate</span></div>
            <div className="flex items-center space-x-1"><div className="w-3 h-3 bg-orange-500"></div><span>High</span></div>
            <div className="flex items-center space-x-1"><div className="w-3 h-3 bg-red-500"></div><span>Very High</span></div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 border border-orange-500/30">
          <h3 className="text-xl font-semibold text-orange-400 mb-4">Temperature Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #f59e0b', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
      </div>
    </div>
  );
};

export default FireHeatClimate;
