import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    const date = url.searchParams.get('date');
    const rooms = db.prepare('SELECT * FROM rooms').all();
    if (!date) return send(response, 200, rooms);
    const bookings = db
      .prepare("SELECT id, room_id, start_time, end_time FROM bookings WHERE date = ? AND status != 'cancelled' ORDER BY start_time")
      .all(date);
    const byRoom = new Map();
    for (const b of bookings) {
      if (!byRoom.has(b.room_id)) byRoom.set(b.room_id, []);
      byRoom.get(b.room_id).push(b);
    }
    return send(response, 200, rooms.map((r) => ({...r, bookings: byRoom.get(r.id) || []})));
  }
  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    const owner = url.searchParams.get('owner') || 'Nam';
    const rows = db
      .prepare(
        `SELECT b.*, r.name AS room_name
         FROM bookings b
         JOIN rooms r ON r.id = b.room_id
         WHERE b.owner = ?
         ORDER BY b.date DESC, b.start_time ASC`,
      )
      .all(owner);
    return send(response, 200, rows);
  }
  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let raw = '';
    for await (const chunk of request) raw += chunk;
    const {roomId, owner, title, date, startTime, endTime} = JSON.parse(raw);
    if (!roomId || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const clash = db
      .prepare("SELECT id FROM bookings WHERE room_id = ? AND date = ? AND status != 'cancelled' AND start_time < ? AND end_time > ?")
      .get(roomId, date, endTime, startTime);
    if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    db.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)').run(
      roomId, owner, title, date, startTime, endTime,
    );
    return send(response, 201, {ok: true});
  }
  const cancelMatch = url.pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
  if (request.method === 'PATCH' && cancelMatch) {
    const id = Number(cancelMatch[1]);
    const result = db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(id);
    if (result.changes === 0) return send(response, 404, {error: 'Không tìm thấy lịch đặt'});
    return send(response, 200, {ok: true});
  }
  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
