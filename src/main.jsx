import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import RoomsView from './RoomsView.jsx';
import MyBookingsView from './MyBookingsView.jsx';
import './styles.css';

function App() {
  const [tab, setTab] = useState('booking');
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const handleBookRoom = (roomId, date) => {
    setSelectedRoomId(roomId);
    setSelectedDate(date);
    setTab('booking');
  };

  return (
    <div className="app">
      <header className="topbar">
        <span className="brand">Đặt phòng họp</span>
        <nav className="nav">
          <button
            type="button"
            className={`nav-item ${tab === 'booking' ? 'active' : ''}`}
            onClick={() => setTab('booking')}
          >
            Đặt phòng
          </button>
          <button
            type="button"
            className={`nav-item ${tab === 'rooms' ? 'active' : ''}`}
            onClick={() => setTab('rooms')}
          >
            Phòng họp
          </button>
          <button
            type="button"
            className={`nav-item ${tab === 'my-bookings' ? 'active' : ''}`}
            onClick={() => setTab('my-bookings')}
          >
            Lịch của tôi
          </button>
        </nav>
      </header>
      <main className="content">
        {tab === 'booking' && (
          <section>
            <h1>Đặt phòng họp</h1>
            <BookingForm initialRoomId={selectedRoomId} initialDate={selectedDate} />
          </section>
        )}
        {tab === 'rooms' && <RoomsView onBookRoom={handleBookRoom} />}
        {tab === 'my-bookings' && <MyBookingsView />}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
