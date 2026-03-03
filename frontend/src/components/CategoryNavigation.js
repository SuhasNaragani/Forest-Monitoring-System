import React from 'react';
import { motion } from 'framer-motion';

const CategoryNavigation = ({ currentCategory, onCategoryChange, onDashboard }) => {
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

  return (
    <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b-2 border-neon-green/30 shadow-2xl fixed top-0 left-0 right-0 z-50">
      <div className="max-w-full px-4">
        <div className="flex items-center justify-between py-3">
          <button
            onClick={onDashboard}
            className="flex items-center space-x-3 px-4 py-2 bg-gradient-to-r from-neon-green/20 to-neon-blue/20 text-white rounded border border-neon-green/50 hover:border-neon-green transition-all"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
            </svg>
            <span className="font-semibold text-sm">Dashboard</span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-neon-green to-neon-blue rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-wide">ECOWATCH</h1>
              <p className="text-xs text-gray-400">Forest Monitoring System</p>
            </div>
          </div>
          
          <div className="w-32"></div>
        </div>

        <nav className="flex items-center justify-center space-x-1 pb-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-all whitespace-nowrap ${
                currentCategory === cat.id
                  ? 'bg-neon-green text-gray-900 shadow-lg shadow-neon-green/50'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700'
              }`}
            >
              <span className="mr-1.5 text-sm">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default CategoryNavigation;
