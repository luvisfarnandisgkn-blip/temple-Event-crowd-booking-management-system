const router = require('express').Router();
const event = {
  id: 1, name: 'Shri Krishna Temple Darshan', location: 'Udupi, Karnataka, India',
  description: 'Reserve a comfortable darshan slot at the historic Shri Krishna Temple. Advance booking helps every devotee enjoy a peaceful, well-managed visit.',
  contact: '+91 820 252 1234', email: 'bookings@shrikrishnatemple.org',
  timings: 'Daily: 5:00 AM – 9:00 PM', importantInfo: 'Please arrive 15 minutes before your session. Carry a valid photo ID and follow temple dress guidelines.'
};
router.get('/', (req, res) => res.json({ success: true, data: [event] }));
router.get('/:id', (req, res) => String(req.params.id) === '1'
  ? res.json({ success: true, data: event })
  : res.status(404).json({ success: false, message: 'Event not found' }));
module.exports = router;
