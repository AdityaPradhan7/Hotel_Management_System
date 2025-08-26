import React, { useEffect, useState } from 'react'
import ActionButtons from '../components/ActionButtons'

function BookingDetail() {
  const [data, setData] = useState([])

  const fetchData = async () => {
    try {
      const res = await fetch('http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.booking_detail.main')
      const json = await res.json()
      setData(json.outputDocList)
    } catch (error) {
      console.error('Failed to fetch booking_detail', error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
        <h1 className="text-4xl font-extrabold text-center text-blue-600 mb-8">Sunshine Hotel - Staff Portal</h1>
      <h1 style={{fontSize:'27px'}}>Booking Detail</h1>
      <ActionButtons />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Booking Detail ID</th>
            <th>Booking ID</th>
            <th>Room Number</th>
            <th>Room Total Price</th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.bkdet_id}>
              <td>{row.bkdet_id}</td>
              <td>{row.booking_id}</td>
              <td>{row.room_number}</td>
              <td>{row.room_total_price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BookingDetail
