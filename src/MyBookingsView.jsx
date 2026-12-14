import {useEffect, useState} from 'react';

function formatDate(yyyyMmDd) {
  const [y, m, d] = yyyyMmDd.split('-');
  return `${d}/${m}/${y}`;
}

export default function MyBookingsView() {
  const [bookings, setBookings] = useState([]);

  const loadBookings = () => {
    fetch('/api/bookings?owner=Nam')
      .then((response) => response.json())
      .then(setBookings);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (booking) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn hủy lịch "${booking.title}" (${formatDate(booking.date)} · ${booking.start_time}–${booking.end_time}) không?`,
    );
    if (!confirmed) return;
    const response = await fetch(`/api/bookings/${booking.id}/cancel`, {method: 'PATCH'});
    if (response.ok) {
      loadBookings();
    }
  };

  return (
    <section>
      <h1>Lịch của tôi</h1>
      <div className="card-grid">
        {bookings.map((b) => {
          const isCancelled = b.status === 'cancelled';
          return (
            <article key={b.id} className="card">
              <h2 className="card-title">{b.title}</h2>
              <p className="card-meta">{b.room_name}</p>
              <p className="card-meta">
                {formatDate(b.date)} · {b.start_time}–{b.end_time}
              </p>
              <div>
                <span className={`badge ${isCancelled ? 'badge-cancelled' : 'badge-active'}`}>
                  {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                </span>
              </div>
              {!isCancelled && (
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => handleCancel(b)}
                >
                  Hủy lịch
                </button>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
