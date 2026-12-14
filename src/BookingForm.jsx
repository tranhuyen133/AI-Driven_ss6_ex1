import {useEffect, useState} from 'react';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({initialRoomId, initialDate}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    ...empty,
    ...(initialRoomId ? {roomId: initialRoomId} : {}),
    ...(initialDate ? {date: initialDate} : {}),
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (initialRoomId || initialDate) {
      setForm((prev) => ({
        ...prev,
        ...(initialRoomId ? {roomId: initialRoomId} : {}),
        ...(initialDate ? {date: initialDate} : {}),
      }));
    }
  }, [initialRoomId, initialDate]);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
    const result = await response.json();
    setMessage(response.ok ? 'Đã đặt phòng' : result.error);
  };

  return (
    <form onSubmit={submit}>
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <label>Ngày <input type="date" {...field('date')} /></label>
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <button className="btn-primary">Đặt phòng</button>
      <p>{message}</p>
    </form>
  );
}
