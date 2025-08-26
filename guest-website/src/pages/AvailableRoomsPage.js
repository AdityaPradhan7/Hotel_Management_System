import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/AvailableRoomsPage.css';

const AvailableRoomsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const startDate = searchParams.get('start_date');
    const endDate = searchParams.get('end_date');

    const fetchAvailableRooms = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.getAvailableRooms.main?start_date=${startDate}&end_date=${endDate}`
        );
        setRooms(response.data.AvailableRooms || []);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch available rooms. Please try again.');
        setLoading(false);
        console.error(err);
      }
    };

    fetchAvailableRooms();
  }, [location.search]);

  const toggleRoomSelection = (room) => {
    setSelectedRooms((prev) => {
      const isSelected = prev.some((r) => r.room_number === room.room_number);
      if (isSelected) {
        return prev.filter((r) => r.room_number !== room.room_number);
      } else {
        return [...prev, room];
      }
    });
  };

  const proceedToBooking = () => {
    const searchParams = new URLSearchParams(location.search);
    navigate('/guest-info', {
      state: {
        selectedRooms,
        checkinDate: searchParams.get('start_date'),
        checkoutDate: searchParams.get('end_date'),
      },
    });
  };

  if (loading) {
    return <div className="container">Loading available rooms...</div>;
  }

  if (error) {
    return <div className="container error">{error}</div>;
  }

  if (rooms.length === 0) {
    return (
      <div className="container no-rooms">
        <h2>Sorry, no rooms available for the selected dates</h2>
        <button className="btn" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Available Rooms</h2>
      <p>Select the rooms you want to book</p>

      <div className="rooms-list">
        {rooms.map((room) => (
          <div key={room.room_number} className="room-card">
            <img
              src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg"
              alt="Hotel Room"
              className="room-image"
            />
            <div className="room-details">
              <h3 className="room-type">{room.room_type} Room</h3>
              <p className="room-price">₹{room.price_per_night} per night</p>
              <p className="room-capacity">Max Occupancy: {room.max_capacity} persons</p>
              <p className="room-amenities">Amenities: WiFi, TV, AC, Room Service</p>
              <button
                className={`btn ${selectedRooms.some((r) => r.room_number === room.room_number) ? 'selected' : ''}`}
                onClick={() => toggleRoomSelection(room)}
              >
                {selectedRooms.some((r) => r.room_number === room.room_number) ? 'Selected' : 'Select'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedRooms.length > 0 && (
      <div className="proceed-section">
        <button 
          className="btn proceed-btn" 
          onClick={proceedToBooking}
        >
          Proceed to Booking ({selectedRooms.length} rooms selected)
        </button>
      </div>
    )}
    </div>
  );
};

export default AvailableRoomsPage;