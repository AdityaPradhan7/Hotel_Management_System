import React, { useEffect, useState } from 'react'
import ActionButtons from '../components/ActionButtons'
import RowActionButtons from '../components/RowActionButtons'

function BookingMaster() {
  const [data, setData] = useState([])

  const fetchData = async () => {
    try {
      const res = await fetch('http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.booking_master.main')
      const json = await res.json()
      setData(json.outputDocList)
    } catch (error) {
      console.error('Failed to fetch booking_master', error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
        <h1 className="text-4xl font-extrabold text-center text-blue-600 mb-8">Sunshine Hotel - Staff Portal</h1>
      <h1 style={{fontSize:'27px'}}>Booking Master</h1>
      <ActionButtons />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Customer Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Checkin Date</th>
            <th>Checkout Date</th>
            <th>Total Price</th>
            <th>Checked Out</th>
            <th>Rooms</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.booking_id}>
              <td>{row.booking_id}</td>
              <td>{row.customer_name}</td>
              <td>{row.phone_number}</td>
              <td>{row.email}</td>
              <td>{new Date(row.checkin_date).toLocaleDateString()}</td>
              <td>{new Date(row.checkout_date).toLocaleDateString()}</td>
              <td>{row.total_price}</td>
              <td>{row.checked_out ? 'Yes' : 'No'}</td>
              <td>{row.number_of_rooms}</td>
              <td><RowActionButtons bookingId={row.booking_id} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BookingMaster
