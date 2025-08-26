import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AvailableRoomsPage from './pages/AvailableRoomsPage';
import GuestInfoPage from './pages/GuestInfoPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/available-rooms" element={<AvailableRoomsPage />} />
        <Route path="/guest-info" element={<GuestInfoPage />} />
        <Route path="/booking-confirmation" element={<BookingConfirmationPage />} />
      </Routes>
    </Router>
  );
}

export default App;