import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Portfolio from './Portfolio';
import CampusMap from './CampusMap';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* The "/" path loads your Portfolio */}
        <Route path="/" element={<Portfolio />} />
        
        {/* The "/campus-navigation" path loads your Map Project */}
        <Route path="/campus-navigation" element={<CampusMap />} />
      </Routes>
    </Router>
  );
};

export default App;