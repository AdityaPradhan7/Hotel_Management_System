import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { jsPDF } from 'jspdf';
import { generateNextBookingId } from '../utils/bookingIdGenerator';
import '../styles/BookingConfirmationPage.css';
import NotoSans from '../fonts/NotoSans-Regular-normal.js';

const BookingConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedRooms, checkinDate, checkoutDate, customerInfo } = location.state || {};
  const [guests, setGuests] = useState([]);
  const [guestName, setGuestName] = useState('');
  const [guestDOB, setGuestDOB] = useState('');
  const [maxGuests, setMaxGuests] = useState(0);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [bookingId, setBookingId] = useState('BK0000');

  useEffect(() => {
    if (!selectedRooms || !checkinDate || !checkoutDate || !customerInfo) {
      navigate('/');
    } else {
      const totalCapacity = selectedRooms.reduce((sum, room) => sum + room.max_capacity, 0);
      setMaxGuests(totalCapacity);
    }
  }, [selectedRooms, checkinDate, checkoutDate, customerInfo, navigate]);

  const addGuest = () => {
    if (guestName && guestDOB && guests.length < maxGuests) {
      setGuests([...guests, { name: guestName, DOB: guestDOB }]);
      setGuestName('');
      setGuestDOB('');
    }
  };

  const removeGuest = (index) => {
    setGuests(guests.filter((_, i) => i !== index));
  };

  // Fetch last booking ID when component mounts
  useEffect(() => {
    const fetchLastBookingId = async () => {
      try {
        const response = await axios.get(
          'http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.getLastBookingID.main'
        );
        const lastId = response.data.last_booking_id;
        setBookingId(generateNextBookingId(lastId));
      } catch (error) {
        console.error("Error fetching last booking ID:", error);
        // Fallback to generating next ID from current state
        setBookingId(prev => generateNextBookingId(prev));
      }
    };
    
    fetchLastBookingId();
  }, []);

  const completeBooking = async () => {
    try {
      // 1. First make the booking master and details
      const bookingPayload = {
        booking_id: bookingId,
        customer_name: customerInfo.customerName,
        email: customerInfo.email,
        phone_number: customerInfo.phone,
        checkin_date: checkinDate,
        checkout_date: checkoutDate,
        selected_rooms: selectedRooms,
      };

      // 2. Send to your booking API
      await axios.post(
        'http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.MakeBooking_Master.main',
        bookingPayload);
        
      setBookingId(bookingId);

      // 3. Then add the guests
      if (guests.length > 0) {
        await axios.post(
          'http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.MakeGuest_Master.main',
          { guests }
        );
      }

      setBookingComplete(true);
      generateInvoice();
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Booking failed. Please try again.');
    }
  };

  const generateInvoice = () => {
    const doc = new jsPDF();
    
    // Load and set custom font
    doc.addFileToVFS("NotoSans-Regular-normal.ttf", NotoSans);
    doc.addFont('NotoSans-Regular-normal.ttf', 'NotoSans-Regular', 'normal');
    doc.setFont("NotoSans-Regular");
  
    const orange = [255, 140, 0]; // Hotel's main theme color
  
    // Header - Hotel Info
    doc.setTextColor(...orange);
    doc.setFontSize(22);
    doc.text('Sunshine Hotel', 105, 20, { align: 'center' });
  
    doc.setTextColor(80, 80, 80);
    doc.setFontSize(12);
    doc.text('123 Sunshine Avenue, Beach City', 105, 28, { align: 'center' });
    doc.text('Phone: +1 234 567 8900 | Email: info@sunshinehotel.com', 105, 34, { align: 'center' });
  
    // Horizontal line under header
    doc.setDrawColor(...orange);
    doc.setLineWidth(0.5);
    doc.line(15, 38, 195, 38);
  
    // Booking Confirmation Title
    doc.setFontSize(16);
    doc.setTextColor(...orange);
    doc.text('BOOKING CONFIRMATION', 105, 48, { align: 'center' });
  
    // Booking Info Section Box
    doc.setDrawColor(220, 220, 220);
    doc.setFillColor(250, 250, 250);
    doc.rect(15, 55, 180, 45, 'F');
  
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(12);
    doc.text(`Booking ID: ${bookingId || 'N/A'}`, 20, 63);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 140, 63);
  
    doc.text(`Customer Name: ${customerInfo.customerName}`, 20, 73);
    doc.text(`Email: ${customerInfo.email}`, 20, 80);
    doc.text(`Phone: ${customerInfo.phone}`, 20, 87);
  
    // Stay Info
    doc.text(`Check-in Date: ${checkinDate}`, 20, 97);
    doc.text(`Check-out Date: ${checkoutDate}`, 90, 97);
  
    const nights = Math.floor((new Date(checkoutDate) - new Date(checkinDate)) / (1000 * 60 * 60 * 24));
    doc.text(`Total Nights: ${nights}`, 160, 97);
  
    // Section Divider
    doc.setDrawColor(230, 230, 230);
    doc.line(15, 103, 195, 103);
  
    // Room Details Title
    doc.setFontSize(14);
    doc.setTextColor(...orange);
    doc.text('Room Details', 15, 112);
  
    // Table Headers
    const colX = {
      roomType: 15,
      price: 75,
      nights: 115,
      subtotal: 145
    };
    doc.setFontSize(13);
    doc.setTextColor(60, 60, 60);
    doc.text('Room Type', colX.roomType, 120);
    doc.text('Price/Night', colX.price, 120);
    doc.text('Nights', colX.nights, 120);
    doc.text('Subtotal', colX.subtotal, 120);
  
    doc.setFontSize(12);
    // Table Rows
    let y = 130;
    let total = 0;
  
    selectedRooms.forEach((room) => {
      const subtotal = room.price_per_night * nights;
      total += subtotal;
  
      doc.text(room.room_type, colX.roomType, y);
      doc.text(`₹${room.price_per_night}`, colX.price, y);
      doc.text(nights.toString(), colX.nights, y);
      doc.text(`₹${subtotal}`, colX.subtotal, y);
      y += 10;
    });
  
    // Grand Total
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(`Grand Total: ₹${total}`, 180, y + 5, { align: 'right' });
  
    // Footer Line
    const minFooterY = doc.internal.pageSize.height - 20;
    const desiredFooterY = y + 35;
    const footerY = Math.min(desiredFooterY, minFooterY);
  
    doc.setDrawColor(230, 230, 230);
    doc.line(15, footerY - 10, 195, footerY - 10);
  
    // Footer Text
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('Thank you for choosing Sunshine Hotel. We wish you a pleasant stay!', 105, footerY, { align: 'center' });
  
    // Save PDF
    doc.save(`SH_${bookingId}.pdf`);
  };  

  if (bookingComplete) {
    return (
      <div className="container">
        <div className="booking-complete">
          <h2>Booking Confirmed!</h2>
          <p>Your booking has been successfully completed.</p>
          <p>Booking ID: {bookingId}</p>
          <p>An invoice has been downloaded to your device.</p>
          <button className="btn" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Add Guests</h2>
      <p style={{ marginBottom: '20px' }}>
        You can add up to {maxGuests} guests. {guests.length} added so far.
      </p>

      <div className="guest-form" style={{maxWidth:'800px'}}>
        <div className="input-group">
          <label htmlFor="guest-name">Guest Name</label>
          <input
            type="text"
            id="guest-name"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            disabled={guests.length >= maxGuests}
          />
        </div>
        <div className="input-group">
          <label htmlFor="guest-dob">Date of Birth</label>
          <input
            type="date"
            id="guest-dob"
            value={guestDOB}
            onChange={(e) => setGuestDOB(e.target.value)}
            disabled={guests.length >= maxGuests}
          />
        </div>
        <button
          type="button"
          className="btn"
          onClick={addGuest}
          disabled={!guestName || !guestDOB || guests.length >= maxGuests}
        >
          Add Guest
        </button>
      </div>

      {guests.length > 0 && (
        <div className="guest-list">
          <h3>Added Guests</h3>
          {guests.map((guest, index) => (
            <div key={index} className="guest-item">
              <div>
                <strong>{guest.name}</strong> - {guest.DOB}
              </div>
              <button className="btn remove-btn" onClick={() => removeGuest(index)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        className="btn complete-btn"
        onClick={completeBooking}
        disabled={bookingComplete}
      >
        Complete Booking & Download Invoice
      </button>
    </div>
  );
};

export default BookingConfirmationPage;