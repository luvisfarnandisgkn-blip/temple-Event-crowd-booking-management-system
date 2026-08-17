const router = require('express').Router();
const sessions = [
  { id: 1, eventId: 1, date: '2026-08-25', name: 'Morning Darshan', startTime: '06:00 AM', endTime: '09:00 AM', capacity: 100, availableSeats: 62, status: 'AVAILABLE' },
  { id: 2, eventId: 1, date: '2026-08-25', name: 'Afternoon Darshan', startTime: '12:00 PM', endTime: '03:00 PM', capacity: 80, availableSeats: 28, status: 'AVAILABLE' },
  { id: 3, eventId: 1, date: '2026-08-26', name: 'Morning Darshan', startTime: '06:00 AM', endTime: '09:00 AM', capacity: 100, availableSeats: 0, status: 'FULL' },
  { id: 4, eventId: 1, date: '2026-08-26', name: 'Evening Aarti', startTime: '05:30 PM', endTime: '07:30 PM', capacity: 120, availableSeats: 69, status: 'AVAILABLE' },
  { id: 5, eventId: 1, date: '2026-08-27', name: 'Morning Darshan', startTime: '06:00 AM', endTime: '09:00 AM', capacity: 100, availableSeats: 91, status: 'AVAILABLE' }
];
const bookings = [
  { bookingId: 'BK20260817001', visitorName: 'Lenson Fernandes', email: 'lenson@example.com', phone: '9876543210', numberOfVisitors: 3, sessionId: 1, address: 'Udupi, Karnataka', specialRequirements: '', status: 'CONFIRMED', createdAt: '2026-08-17T08:00:00.000Z', updatedAt: '2026-08-17T08:00:00.000Z' },
  { bookingId: 'BK20260817002', visitorName: 'Ananya Rao', email: 'ananya@example.com', phone: '9988776655', numberOfVisitors: 5, sessionId: 4, address: '', specialRequirements: 'Senior citizen assistance requested', status: 'CONFIRMED', createdAt: '2026-08-17T08:15:00.000Z', updatedAt: '2026-08-17T08:15:00.000Z' }
];
const indianPhone = /^[6-9]\d{9}$/;
const validName = /^[A-Za-z][A-Za-z .'-]{1,59}$/;
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function apiError(res, status, message) { return res.status(status).json({ success: false, message }); }
function validate(body, session, ignoreVisitors = 0) {
  if (!validName.test((body.visitorName || '').trim())) return 'Please enter a valid visitor name';
  if (!email.test((body.email || '').trim())) return 'Please enter a valid email address';
  if (!indianPhone.test(String(body.phone || ''))) return 'Please enter a valid Indian mobile number';
  const count = Number(body.numberOfVisitors);
  if (!Number.isInteger(count) || count < 1) return 'Number of visitors must be at least 1';
  if (!session) return 'Selected session does not exist';
  if (session.availableSeats + ignoreVisitors < count) return 'This session does not have enough available seats';
  return null;
}
function publicBooking(b) { const s = sessions.find(x => x.id === b.sessionId); return { ...b, sessionName: s?.name, date: s?.date, session: s }; }
router.get('/', (req, res) => res.json({ success: true, data: bookings.map(publicBooking) }));
router.get('/:id', (req, res) => { const b = bookings.find(x => x.bookingId === req.params.id); return b ? res.json({ success: true, data: publicBooking(b) }) : apiError(res, 404, 'Booking not found'); });
router.post('/', (req, res) => {
  const session = sessions.find(s => s.id === Number(req.body.sessionId) && s.date === req.body.date);
  const error = validate(req.body, session); if (error) return apiError(res, error.includes('enough') ? 409 : 400, error);
  const now = new Date().toISOString(); const bookingId = `BK${now.slice(0, 10).replaceAll('-', '')}${String(bookings.length + 1).padStart(3, '0')}`;
  const booking = { bookingId, visitorName: req.body.visitorName.trim(), email: req.body.email.trim(), phone: String(req.body.phone), numberOfVisitors: Number(req.body.numberOfVisitors), sessionId: session.id, address: req.body.address?.trim() || '', specialRequirements: req.body.specialRequirements?.trim() || '', status: 'CONFIRMED', createdAt: now, updatedAt: now };
  session.availableSeats -= booking.numberOfVisitors; if (!session.availableSeats) session.status = 'FULL'; bookings.push(booking);
  res.status(201).json({ success: true, message: 'Booking confirmed successfully', data: publicBooking(booking) });
});
router.put('/:id', (req, res) => {
  const booking = bookings.find(x => x.bookingId === req.params.id); if (!booking) return apiError(res, 404, 'Booking not found');
  if (booking.status === 'CANCELLED') return apiError(res, 400, 'Cancelled bookings cannot be modified');
  const oldSession = sessions.find(s => s.id === booking.sessionId); const nextSession = sessions.find(s => s.id === Number(req.body.sessionId) && s.date === req.body.date);
  const sameSession = oldSession?.id === nextSession?.id; const error = validate(req.body, nextSession, sameSession ? booking.numberOfVisitors : 0); if (error) return apiError(res, error.includes('enough') ? 409 : 400, error);
  oldSession.availableSeats += booking.numberOfVisitors; oldSession.status = 'AVAILABLE'; nextSession.availableSeats -= Number(req.body.numberOfVisitors); if (!nextSession.availableSeats) nextSession.status = 'FULL';
  Object.assign(booking, { visitorName: req.body.visitorName.trim(), email: req.body.email.trim(), phone: String(req.body.phone), numberOfVisitors: Number(req.body.numberOfVisitors), sessionId: nextSession.id, address: req.body.address?.trim() || '', specialRequirements: req.body.specialRequirements?.trim() || '', updatedAt: new Date().toISOString() });
  res.json({ success: true, message: 'Booking updated successfully', data: publicBooking(booking) });
});
router.delete('/:id', (req, res) => {
  const booking = bookings.find(x => x.bookingId === req.params.id); if (!booking) return apiError(res, 404, 'Booking not found');
  if (booking.status !== 'CANCELLED') { const s = sessions.find(x => x.id === booking.sessionId); s.availableSeats += booking.numberOfVisitors; s.status = 'AVAILABLE'; booking.status = 'CANCELLED'; booking.updatedAt = new Date().toISOString(); }
  res.json({ success: true, message: 'Booking cancelled successfully', data: publicBooking(booking) });
});
router.patch('/:id/status', (req, res) => { const b = bookings.find(x => x.bookingId === req.params.id); const allowed = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED']; if (!b) return apiError(res, 404, 'Booking not found'); if (!allowed.includes(req.body.status)) return apiError(res, 400, 'Invalid booking status'); b.status = req.body.status; b.updatedAt = new Date().toISOString(); res.json({ success: true, data: publicBooking(b) }); });
module.exports = router;
module.exports.sessions = sessions;
