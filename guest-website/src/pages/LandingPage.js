import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LandingPage.css';

const LandingPage = () => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (startDate && endDate) {
      navigate(`/available-rooms?start_date=${startDate}&end_date=${endDate}`);
    }
  };

  return (
    <div className="landing-page-wrapper">
      {/* Video Background */}
      <div className="video-container">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="background-video"
          onError={(e) => console.error("Video error:", e.target.error)}
        >
          <source src="/videos/hotel-background.mp4" type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>
      </div>

      {/* Content Overlay */}
      <div className="landing-content">
        <h1>Sunshine Hotel</h1>
        <p className="tagline">Experience Luxury Like Never Before</p>
        
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label htmlFor="start-date">Check-in Date</label>
            <input
              type="date"
              id="start-date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="end-date">Check-out Date</label>
            <input
              type="date"
              id="end-date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate || new Date().toISOString().split('T')[0]}
              required
            />
          </div>
          <button type="submit" className="btn">
            Check Availability
          </button>
        </form>
      </div>
    </div>
  );
};

export default LandingPage;