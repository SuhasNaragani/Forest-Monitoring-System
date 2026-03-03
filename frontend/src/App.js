import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const FuturisticDashboard = lazy(() => import('./components/FuturisticDashboard'));

function App() {
  return (
    <Router>
      <Suspense fallback={
        <div className="min-h-screen bg-dark-bg flex items-center justify-center">
          <div className="text-white text-2xl">Loading EcoWatch...</div>
        </div>
      }>
        <Routes>
          <Route path="/" element={<FuturisticDashboard />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;