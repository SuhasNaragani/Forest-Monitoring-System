import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const ForestMap = () => {
  const [deforestationZones, setDeforestationZones] = useState([]);
  const [selectedZone, setSelectedZone] = useState(null);

  useEffect(() => {
    const fetchDeforestationData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/forest/deforestation');
        setDeforestationZones(response.data);
      } catch (error) {
        console.error('Error fetching deforestation data:', error);
        // Fallback data
        setDeforestationZones([
          { id: 1, lat: -3.4653, lng: -62.2159, severity: 'high', area: 45.2 },
          { id: 2, lat: -3.1190, lng: -60.0217, severity: 'medium', area: 23.7 },
          { id: 3, lat: -2.9180, lng: -59.9542, severity: 'low', area: 12.1 }
        ]);
      }
    };

    fetchDeforestationData();
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#eab308';
      default: return '#22c55e';
    }
  };

  const getSeverityRadius = (severity) => {
    switch (severity) {
      case 'high': return 5000;
      case 'medium': return 3000;
      case 'low': return 1500;
      default: return 1000;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-dark-card/60 backdrop-blur-sm rounded-lg p-6 neon-border"
    >
      <h2 className="text-xl font-semibold text-neon-green mb-4">🗺️ Forest Health Map</h2>
      
      <div className="h-96 rounded-lg overflow-hidden border border-neon-green/30">
        <MapContainer
          center={[-3.2, -61.5]}
          zoom={8}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {deforestationZones.map((zone) => (
            <Circle
              key={zone.id}
              center={[zone.lat, zone.lng]}
              radius={getSeverityRadius(zone.severity)}
              pathOptions={{
                color: getSeverityColor(zone.severity),
                fillColor: getSeverityColor(zone.severity),
                fillOpacity: 0.3,
                weight: 2
              }}
              eventHandlers={{
                click: () => setSelectedZone(zone)
              }}
            >
              <Popup>
                <div className="text-black">
                  <h3 className="font-bold">Deforestation Zone {zone.id}</h3>
                  <p>Severity: <span className="capitalize font-medium">{zone.severity}</span></p>
                  <p>Area: {zone.area} km²</p>
                  <p>Coordinates: {zone.lat.toFixed(4)}, {zone.lng.toFixed(4)}</p>
                </div>
              </Popup>
            </Circle>
          ))}
        </MapContainer>
      </div>

      {/* Zone Details */}
      {selectedZone && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 bg-dark-bg/50 rounded-lg border border-neon-green/30"
        >
          <h3 className="text-lg font-semibold text-neon-green mb-2">
            Zone {selectedZone.id} Details
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-400">Severity Level</p>
              <p className="font-medium capitalize" style={{ color: getSeverityColor(selectedZone.severity) }}>
                {selectedZone.severity}
              </p>
            </div>
            <div>
              <p className="text-gray-400">Affected Area</p>
              <p className="font-medium text-white">{selectedZone.area} km²</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Legend */}
      <div className="mt-4 flex justify-center space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span>High Risk</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <span>Medium Risk</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <span>Low Risk</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ForestMap;