const router = require('express').Router();
const { sessions } = require('./bookings');
router.get('/', (req, res) => {
  const data = req.query.date ? sessions.filter(s => s.date === req.query.date) : sessions;
  res.json({ success: true, data });
});
module.exports = router;
