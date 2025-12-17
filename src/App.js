// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Home from './components/Home';
import Login from './components/Login'; // <--- NEW IMPORT
import Admin from './components/Admin';
import Events from './components/Events';
import Student from './components/Student';
import Alumni from './components/Alumni';
import Search from './components/Search';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} /> {/* <--- NEW ROUTE */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/events" element={<Events />} />
        <Route path="/student" element={<Student />} />
        <Route path="/alumni" element={<Alumni />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </Router>
  );
}

export default App;