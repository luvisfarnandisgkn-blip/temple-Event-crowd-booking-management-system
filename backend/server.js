const express = require('express');
const cors = require('cors');
const eventsRouter = require('./routes/events');
const sessionsRouter = require('./routes/sessions');
const bookingsRouter = require('./routes/bookings');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/events', eventsRouter);
app.use('/api/sessions', sessionsRouter);
app.use('/api/bookings', bookingsRouter);
app.use((req, res) => res.status(404).json({ success: false, message: 'API endpoint not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Temple Booking API running at http://localhost:${port}`));
