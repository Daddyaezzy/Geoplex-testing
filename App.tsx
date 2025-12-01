import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Shell from './components/layout/Shell';
import Dashboard from './modules/Dashboard';
import Commercial from './modules/Commercial';
import Jobs from './modules/Jobs';
import Assets from './modules/Assets';
import HSE from './modules/HSE';
import HR from './modules/HR';

const App: React.FC = () => {
  return (
    <Router>
      <Shell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/commercial" element={<Commercial />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/hse" element={<HSE />} />
          <Route path="/hr" element={<HR />} />
          {/* Fallback for undefined routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Shell>
    </Router>
  );
};

export default App;