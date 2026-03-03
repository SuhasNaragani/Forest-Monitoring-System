import React from 'react';
import { motion } from 'framer-motion';

const Earth3D = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="h-64 w-full rounded-lg overflow-hidden bg-dark-card/60 backdrop-blur-sm neon-border flex items-center justify-center relative"
    >
      {/* Real Earth Satellite Image */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="w-48 h-48 rounded-full shadow-2xl overflow-hidden relative"
        style={{
          boxShadow: '0 0 60px rgba(34, 197, 94, 0.6), inset 0 0 30px rgba(0, 0, 0, 0.5)'
        }}
      >
        {/* NASA Blue Marble - Real Earth Satellite Image */}
        <img 
          src="https://eoimages.gsfc.nasa.gov/images/imagerecords/57000/57723/globe_west_2048.jpg"
          alt="Earth from Space"
          className="w-full h-full object-cover"
          style={{
            filter: 'brightness(1.1) contrast(1.2)'
          }}
        />
        
        {/* Atmospheric glow effect */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 30% 30%, transparent 40%, rgba(34, 197, 94, 0.2) 70%, rgba(34, 197, 94, 0.4) 100%)'
          }}
        />
      </motion.div>
      
      {/* Label */}
      <div className="absolute bottom-4 text-center">
        <p className="text-neon-green text-sm font-semibold">Real Satellite View</p>
        <p className="text-gray-400 text-xs">NASA Blue Marble</p>
      </div>
    </motion.div>
  );
};

export default Earth3D;