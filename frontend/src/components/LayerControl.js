import React, { useState } from 'react';
import { motion } from 'framer-motion';

const LayerControl = ({ onLayerChange, activeLayers }) => {
  const layers = [
    { id: 'ndvi', name: 'Vegetation (NDVI)', icon: '🌿', color: 'green-500' },
    { id: 'temperature', name: 'Temperature', icon: '🌡️', color: 'red-400' },
    { id: 'deforestation', name: 'Deforestation Zones', icon: '🪓', color: 'red-500' },
    { id: 'fireRisk', name: 'Fire Risk Areas', icon: '🔥', color: 'orange-500' },
    { id: 'pest', name: 'Pest Infections', icon: '🦠', color: 'yellow-500' },
    { id: 'clouds', name: 'Cloud Cover', icon: '☁️', color: 'gray-400' },
    { id: 'humidity', name: 'Humidity Levels', icon: '💨', color: 'blue-400' }
  ];

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="absolute top-4 left-4 z-10 bg-dark-card/80 backdrop-blur-sm rounded-lg p-4 neon-border"
    >
      <h3 className="text-lg font-semibold text-neon-green mb-3">Map Layers</h3>
      <div className="space-y-2">
        {layers.map((layer) => (
          <motion.button
            key={layer.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onLayerChange(layer.id)}
            className={`w-full flex items-center space-x-3 p-2 rounded-lg transition-all ${
              activeLayers.includes(layer.id)
                ? `bg-${layer.color}/20 border border-${layer.color}/50`
                : 'bg-dark-bg/50 hover:bg-dark-bg/70'
            }`}
          >
            <span className="text-xl">{layer.icon}</span>
            <span className={`text-sm ${activeLayers.includes(layer.id) ? `text-${layer.color}` : 'text-gray-300'}`}>
              {layer.name}
            </span>
            <div className={`ml-auto w-3 h-3 rounded-full ${
              activeLayers.includes(layer.id) ? `bg-${layer.color}` : 'bg-gray-600'
            }`} />
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default LayerControl;