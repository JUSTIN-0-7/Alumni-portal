import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- Public Website Components ---
import PublicHome from './components/PublicHome';
import PublicAbout from './components/PublicAbout';
import PublicEvents from './components/PublicEvents';
import PublicContact from './components/PublicContact';

// --- Private Dashboard Components ---
import Login from './components/Login';
import Alumni from './components/Alumni';
import Student from './components/Student';
import Admin from './components/Admin';

const App = () => {
  return (
    <Router>
      <div className="app-main">
        <Routes>
          {/* Public Website Routes (Accessible to everyone) */}
          <Route path="/" element={<PublicHome />} />
          <Route path="/about" element={<PublicAbout />} />
          <Route path="/events-public" element={<PublicEvents />} />
          <Route path="/contact" element={<PublicContact />} />
          
          {/* Authentication Route */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected Dashboard Routes (Only after login) */}
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/student" element={<Student />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;