import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import SubmitFeedback from './pages/SubmitFeedback';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Submit Feedback</Link> | 
        <Link to="/admin">Admin Dashboard</Link>
      </nav>
      <Routes>
        <Route path="/" element={<SubmitFeedback />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
