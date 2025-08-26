import React from 'react';

function ActionButtons() {
  const handleClick = async (apiUrl) => {
    try {
      await fetch(apiUrl);
      alert('Action completed successfully');
    } catch (error) {
      console.error('Error performing action', error);
      alert('Error performing action');
    }
  };

  return (
    <div className="flex gap-4 mb-8 justify-center">
      <button
        title="Update the status of rooms to 'Booked' whose check-in date is today"
        onClick={() => handleClick('http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.UpdBooked.main')}
        className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition duration-300 ease-in-out transform hover:scale-105"
      >
        Update to 'Booked'
      </button>

      <button
        title="Update the status of rooms to 'Pending Checkout' whose check-out date is today"
        onClick={() => handleClick('http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.UpdPendingCheckout.main')}
        className="px-5 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition duration-300 ease-in-out transform hover:scale-105"
      >
        Update to 'Pending Checkout'
      </button>

      <button
        title="Delete bookings with 3-month old checkout dates"
        onClick={() => handleClick('http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.DeleteBooking.main')}
        className="px-5 py-2 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 transition duration-300 ease-in-out transform hover:scale-105"
      >
        Delete 3 months old Bookings
      </button>
      <br /><br />
    </div>
  );
}

export default ActionButtons;
