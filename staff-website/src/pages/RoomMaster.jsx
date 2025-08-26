import React, { useEffect, useState } from 'react'
import ActionButtons from '../components/ActionButtons'

function RoomMaster() {
  const [data, setData] = useState([])

  const fetchData = async () => {
    try {
      const res = await fetch('http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.room_master.main')
      const json = await res.json()
      setData(json.outputDocList)
    } catch (error) {
      console.error('Failed to fetch room_master', error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
        <h1 className="text-4xl font-extrabold text-center text-blue-600 mb-8">Sunshine Hotel - Staff Portal</h1>
      <h1 style={{fontSize:'27px'}}>Room Master</h1>
      <ActionButtons />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Room Number</th>
            <th>Status</th>
            <th>Floor</th>
            <th>Room Type</th>
            <th>Max Capacity</th>
            <th>Price Per Night</th>
          </tr>
        </thead>
        <tbody>
          {data.map(room => (
            <tr key={room.room_number}>
              <td>{room.room_number}</td>
              <td>{room.current_status}</td>
              <td>{room.floor}</td>
              <td>{room.room_type}</td>
              <td>{room.max_capacity}</td>
              <td>{room.price_per_night}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default RoomMaster
