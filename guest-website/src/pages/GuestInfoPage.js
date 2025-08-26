import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/GuestInfoPage.css';

const GuestInfoPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedRooms, checkinDate, checkoutDate } = location.state || {};
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [maxGuests, setMaxGuests] = useState(0);

  useEffect(() => {
    if (!selectedRooms || !checkinDate || !checkoutDate) {
      navigate('/');
    } else {
      const totalCapacity = selectedRooms.reduce((sum, room) => sum + room.max_capacity, 0);
      setMaxGuests(totalCapacity);
    }
  }, [selectedRooms, checkinDate, checkoutDate, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (customerName && email && phone) {
      navigate('/booking-confirmation', {
        state: {
          selectedRooms,
          checkinDate,
          checkoutDate,
          customerInfo: { customerName, email, phone },
        },
      });
    }
  };

  if (!selectedRooms) {
    return null;
  }

  return (
    <div className="container">
      <h2>Your Information</h2>
      <p style={{ marginBottom: '30px' }}>Please provide your details to complete the booking</p>

      <div className="booking-summary" style={{maxWidth:'400px'}}>
        <h3>Booking Summary</h3>
        <p>Check-in: {checkinDate}</p>
        <p>Check-out: {checkoutDate}</p>
        <p>Rooms Selected: {selectedRooms.length}</p>
        <p>Maximum Guests Allowed: {maxGuests}</p>
      </div>

      <form onSubmit={handleSubmit} className="guest-info-form">
        <div className="input-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />
        </div>
        <div className="input-group" >
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn">
          Proceed
        </button>
      </form>
    </div>
  );
};

export default GuestInfoPage;