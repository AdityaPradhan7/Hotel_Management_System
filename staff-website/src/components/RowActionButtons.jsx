import React from 'react';

function RowActionButtons({ bookingId }) {
  const handleClick = async (apiUrl) => {
    try {
      await fetch(`${apiUrl}?booking_id=${bookingId}`);
      alert('Action completed successfully');
    } catch (error) {
      console.error('Error performing action', error);
      alert('Error performing action');
    }
  };

  return (
    <div className="flex gap-2 justify-start">
      <button
        onClick={() => handleClick('http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.UpdOccupied.main')}
        className="px-5 py-2 bg-yellow-600 text-white rounded-lg shadow-md hover:bg-yellow-700 transition duration-300 ease-in-out transform hover:scale-105"
      >
        UpdOccupied
      </button>

      <button
        onClick={() => handleClick('http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.Checkout.main')}
        className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition duration-300 ease-in-out transform hover:scale-105"
      >
        Checkout
      </button>

      <button
        onClick={() => handleClick('http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.CancelBooking.main')}
        className="px-5 py-2 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 transition duration-300 ease-in-out transform hover:scale-105"
      >
        CancelBooking
      </button>
    </div>
  );
}

export default RowActionButtons;
