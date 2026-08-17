# Temple / Event Crowd Booking Management System

A complete college mini-project for reserving Shri Krishna Temple darshan slots. It includes a responsive vanilla HTML/CSS/JavaScript frontend, an Express REST API, and a MySQL schema with sample data.

## Project structure

```
temple-event-booking/
├── frontend/  # Open index.html after starting the API
├── backend/   # Express API (uses in-memory sample data for demo simplicity)
└── database/  # MySQL schema, data, and example SQL operations
```

## Run it

1. Install Node.js 18+.
2. In `backend`, run `npm install` and then `npm start`.
3. Open `frontend/index.html` in a browser (or use VS Code Live Server).
4. Browse to `http://localhost:5000/api/events` to verify the API.

The API is deliberately backed by in-memory data so the project is instantly runnable without a database server; it resets when the API restarts. The provided `database/temple_booking.sql` is the complete MySQL design, data seed, and query demonstration. To create the database, run `mysql -u root -p < database/temple_booking.sql` from the project folder, or import it in MySQL Workbench.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/events` | All event information |
| GET | `/api/events/:id` | One event |
| GET | `/api/sessions?date=2026-08-25` | Available sessions, optionally by date |
| GET | `/api/bookings` | All bookings |
| GET | `/api/bookings/:bookingId` | Booking details |
| POST | `/api/bookings` | Create booking |
| PUT | `/api/bookings/:bookingId` | Modify booking |
| DELETE | `/api/bookings/:bookingId` | Cancel booking and restore seats |
| PATCH | `/api/bookings/:bookingId/status` | Set PENDING, CONFIRMED, CANCELLED, or COMPLETED |

Example create request:

```json
POST /api/bookings
{"visitorName":"Lenson Fernandes","email":"lenson@example.com","phone":"9876543210","numberOfVisitors":3,"date":"2026-08-25","sessionId":1}
```

Successful responses return `201` with `{ "success": true, "message": "Booking confirmed successfully", "data": { ... } }`. Invalid input returns `400`, a missing resource returns `404`, and insufficient seats returns `409`.

## Testing checklist

- Create a booking with a valid name, email, Indian mobile number and a free session.
- Try an invalid name, email, phone, zero visitors, and visitor count greater than the displayed seats.
- Select the fully booked 26 August morning session (its button is disabled).
- Search and filter the booking list; view a booking’s details.
- Modify a booking’s visitor count or session; confirm availability updates.
- Cancel it; confirm the status changes to CANCELLED and capacity is restored.
- Request a non-existent booking, such as `/api/bookings/BK999`, to verify the 404 response.

## How to Demonstrate This Project in Class

1. Start at the hero section and explain the temple information and visitor guidance.
2. Change the session date and point out capacity, availability, and the disabled full session.
3. Select a session and submit a valid booking; show client-side validation by briefly entering an invalid phone number.
4. Show the generated confirmation ID and print option.
5. Open My Bookings, search for the new ID, view its modal details, then modify its visitor count.
6. Cancel the booking and show the restored session capacity.
7. Open `/api/sessions` and `/api/bookings` in the browser or Postman to demonstrate the REST API.
8. Open the SQL file to explain the Event → Session → Booking foreign-key relationship, sample data, and CRUD queries.
