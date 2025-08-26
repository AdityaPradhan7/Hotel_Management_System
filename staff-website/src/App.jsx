import { Routes, Route, Link } from 'react-router-dom'
import LandingPage from './LandingPage';
import BookingMaster from './pages/BookingMaster'
import BookingDetail from './pages/BookingDetail'
import RoomMaster from './pages/RoomMaster'
import GuestMaster from './pages/GuestMaster'

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/booking-master" style={{ margin: '0 10px' }}>Booking Master</Link>
        <Link to="/booking-detail" style={{ margin: '0 10px' }}>Booking Detail</Link>
        <Link to="/room-master" style={{ margin: '0 10px' }}>Room Master</Link>
        <Link to="/guest-master" style={{ margin: '0 10px' }}>Guest Master</Link>
      </nav>

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/booking-master" element={<BookingMaster />} />
        <Route path="/booking-detail" element={<BookingDetail />} />
        <Route path="/room-master" element={<RoomMaster />} />
        <Route path="/guest-master" element={<GuestMaster />} />
      </Routes>
    </div>
  )
}

export default App
