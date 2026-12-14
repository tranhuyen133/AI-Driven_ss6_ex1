import {useEffect, useState} from 'react';

function formatDate(yyyyMmDd) {
  const [y, m, d] = yyyyMmDd.split('-');
  return `${d}/${m}/${y}`;
}

export default function RoomsView({onBookRoom}) {
  const [date, setDate] = useState('2026-12-14');
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch(`/api/rooms?date=${encodeURIComponent(date)}`)
      .then((response) => response.json())
      .then(setRooms);
  }, [date]);

  return (
    <section>
      <h1>Phòng họp</h1>
      <div className="filter-bar">
        <label className="date-filter">
          <span>Ngày: {formatDate(date)}</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>
      <div className="card-grid">
        {rooms.map((room) => (
          <article key={room.id} className="card">
            <h2 className="card-title">{room.name}</h2>
            <p className="card-meta">Sức chứa: {room.capacity} người</p>
            {room.bookings && room.bookings.length > 0 ? (
              <div className="card-slots">
                {room.bookings.map((b) => (
                  <p key={b.id} className="card-slot">
                    {b.start_time}–{b.end_time} đã đặt
                  </p>
                ))}
              </div>
            ) : (
              <p className="card-slot">Còn trống cả ngày</p>
            )}
            <button
              type="button"
              className="btn-primary"
              onClick={() => onBookRoom(String(room.id), date)}
            >
              Đặt phòng này
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
