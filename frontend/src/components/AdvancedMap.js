import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Circle, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const GEELayer = ({ tileUrl }) => {
  const map = useMap();
  const layerRef = useRef(null);
  
  useEffect(() => {
    if (layerRef.current) {
      map.removeLayer(layerRef.current);
      layerRef.current = null;
    }
    
    if (tileUrl) {
      console.log('Adding GEE layer with URL:', tileUrl);
      layerRef.current = L.tileLayer(tileUrl, {
        opacity: 0.8,
        maxZoom: 18,
        minZoom: 1,
        tileSize: 256
      });
      layerRef.current.addTo(map);
      
      layerRef.current.on('tileerror', (error) => {
        console.error('Tile loading error:', error);
      });
      
      layerRef.current.on('tileload', () => {
        console.log('Tile loaded successfully');
      });
    }
    
    return () => {
      if (layerRef.current) {
        map.removeLayer(layerRef.current);
        layerRef.current = null;
      }
    };
  }, [tileUrl, map]);
  
  return null;
};

const AdvancedMap = () => {
  const [selectedRegion, setSelectedRegion] = useState('Amazonas');
  const [selectedLayer, setSelectedLayer] = useState('satellite');
  const [geeData, setGeeData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [deforestationZones, setDeforestationZones] = useState([]);
  
  const amazonRegions = [
    { name: 'Amazonas', coverage: '98%', deforestation: '0.2%', alerts: 3 },
    { name: 'Rondônia', coverage: '76%', deforestation: '1.8%', alerts: 12 },
    { name: 'Acre', coverage: '89%', deforestation: '0.7%', alerts: 5 },
    { name: 'Pará', coverage: '82%', deforestation: '1.2%', alerts: 8 }
  ];

  useEffect(() => {
    if (selectedLayer !== 'satellite') {
      fetchGEEData();
    } else {
      setGeeData(null);
    }
    
    if (selectedLayer === 'deforestation') {
      fetchDeforestationZones();
    } else {
      setDeforestationZones([]);
    }
  }, [selectedLayer]);

  const fetchGEEData = async () => {
    try {
      setLoading(true);
      const layerType = selectedLayer === 'vegetation' ? 'ndvi' : selectedLayer;
      const response = await fetch(`http://localhost:5000/api/forest/layers/${layerType}`);
      const data = await response.json();
      console.log('GEE Data received:', data);
      setGeeData(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching GEE data:', error);
      setLoading(false);
    }
  };

  const fetchDeforestationZones = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/forest/deforestation');
      const data = await response.json();
      setDeforestationZones(data.zones || []);
    } catch (error) {
      console.error('Error fetching deforestation zones:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative h-96 rounded-lg overflow-hidden border border-neon-green/30"
    >
      {/* Real Satellite Map */}
      <MapContainer 
        center={[-3.4653, -62.2159]} 
        zoom={6} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution='Esri'
        />
        {geeData && geeData.tileUrl && (
          <GEELayer tileUrl={geeData.tileUrl} />
        )}
        
        {/* Deforestation Zone Circles */}
        {selectedLayer === 'deforestation' && deforestationZones.map((zone) => (
          <Circle
            key={zone.id}
            center={[zone.lat, zone.lng]}
            radius={zone.area * 300}
            pathOptions={{
              color: zone.severity === 'critical' ? '#dc2626' : 
                     zone.severity === 'high' ? '#ef4444' : 
                     zone.severity === 'moderate' ? '#f59e0b' : '#fbbf24',
              fillColor: zone.severity === 'critical' ? '#dc2626' : 
                         zone.severity === 'high' ? '#ef4444' : 
                         zone.severity === 'moderate' ? '#f59e0b' : '#fbbf24',
              fillOpacity: 0.4,
              weight: 2
            }}
          >
            <Popup>
              <div className="text-sm">
                <h4 className="font-bold text-red-600 mb-1">Deforestation Zone</h4>
                <p><strong>Severity:</strong> <span className="capitalize">{zone.severity}</span></p>
                <p><strong>Area Lost:</strong> {zone.area} km²</p>
                <p><strong>Year:</strong> {zone.year}</p>
                <p><strong>Loss Pixels:</strong> {zone.loss_pixels || 'N/A'}</p>
              </div>
            </Popup>
          </Circle>
        ))}
      </MapContainer>

      {/* Layer Selector */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-4 left-4 bg-dark-card/90 backdrop-blur-sm rounded-lg p-3 neon-border z-[1000]"
      >
        <h4 className="text-sm font-semibold text-neon-green mb-2">Satellite Layers</h4>
        <div className="space-y-1">
          {[
            { id: 'satellite', label: '🛰️ Satellite View', desc: 'High-res imagery' },
            { id: 'vegetation', label: '🌿 Vegetation (NDVI)', desc: 'Sentinel-2 data' },
            { id: 'temperature', label: '🌡️ Temperature', desc: 'MODIS LST data' },
            { id: 'deforestation', label: '🔥 Deforestation', desc: 'Hansen dataset' }
          ].map((layer) => (
            <button
              key={layer.id}
              onClick={() => setSelectedLayer(layer.id)}
              className={`w-full text-left px-3 py-2 rounded text-xs transition-all ${
                selectedLayer === layer.id
                  ? 'bg-neon-green/20 text-neon-green border border-neon-green/50'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              <div className="font-medium">{layer.label}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">{layer.desc}</div>
            </button>
          ))}
        </div>
        {loading && (
          <div className="text-xs text-yellow-400 mt-2 animate-pulse">⏳ Loading from GEE...</div>
        )}
        {geeData && (
          <div className="text-xs text-green-400 mt-2">✓ Real satellite data loaded</div>
        )}
      </motion.div>

      {/* Region Info Panel */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-4 right-4 bg-dark-card/90 backdrop-blur-sm rounded-lg p-4 neon-border max-w-xs z-[1000]"
      >
        <h4 className="text-lg font-semibold text-neon-green mb-3">Amazon Regions</h4>
        <div className="space-y-2">
          {amazonRegions.map((region) => (
            <motion.div
              key={region.name}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedRegion(region.name)}
              className={`p-2 rounded cursor-pointer transition-all ${
                selectedRegion === region.name 
                  ? 'bg-neon-green/20 border border-neon-green/50' 
                  : 'bg-gray-800/50 hover:bg-gray-700/50'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-medium text-white">{region.name}</span>
                <span className={`text-xs px-2 py-1 rounded ${
                  region.alerts > 10 ? 'bg-red-500/20 text-red-400' :
                  region.alerts > 5 ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-green-500/20 text-green-400'
                }`}>
                  {region.alerts} alerts
                </span>
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Coverage: {region.coverage} | Deforestation: {region.deforestation}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-4 left-4 bg-dark-card/90 backdrop-blur-sm rounded-lg p-4 neon-border"
      >
        <h4 className="text-sm font-semibold text-neon-blue mb-2">Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-300">Healthy Forest</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-gray-300">Fire Risk</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-gray-300">Deforestation</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AdvancedMap;