import React, { useEffect, useState } from 'react'
import ActionButtons from '../components/ActionButtons'

function GuestMaster() {
  const [data, setData] = useState([])

  const fetchData = async () => {
    try {
      const res = await fetch('http://localhost:8080/tenant/default/public/packages.Hotel_Management.APIs.guest_master.main')
      const json = await res.json()
      setData(json.outputDocList)
    } catch (error) {
      console.error('Failed to fetch guest_master', error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
        <h1 className="text-4xl font-extrabold text-center text-blue-600 mb-8">Sunshine Hotel - Staff Portal</h1>
      <h1 style={{fontSize:'27px'}}>Guest Master</h1>
      <ActionButtons />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Guest ID</th>
            <th>Name</th>
            <th>Booking ID</th>
            <th>Date of Birth</th>
          </tr>
        </thead>
        <tbody>
          {data.map(guest => (
            <tr key={guest.guest_id}>
              <td>{guest.guest_id}</td>
              <td>{guest.name}</td>
              <td>{guest.booking_id}</td>
              <td>{new Date(guest.DOB).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default GuestMaster
