-- Temple / Event Crowd Booking Management System
CREATE DATABASE IF NOT EXISTS temple_booking;
USE temple_booking;

CREATE TABLE events (
  id INT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(150) NOT NULL, location VARCHAR(200) NOT NULL,
  description TEXT NOT NULL, contact VARCHAR(30) NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE sessions (
  id INT PRIMARY KEY AUTO_INCREMENT, event_id INT NOT NULL, session_date DATE NOT NULL, session_name VARCHAR(100) NOT NULL,
  start_time TIME NOT NULL, end_time TIME NOT NULL, capacity INT NOT NULL CHECK (capacity > 0),
  available_capacity INT NOT NULL CHECK (available_capacity >= 0), status ENUM('AVAILABLE','FULL','CLOSED') NOT NULL DEFAULT 'AVAILABLE',
  CONSTRAINT fk_session_event FOREIGN KEY (event_id) REFERENCES events(id), UNIQUE KEY unique_session (event_id, session_date, session_name)
);
CREATE TABLE bookings (
  id INT PRIMARY KEY AUTO_INCREMENT, booking_id VARCHAR(20) NOT NULL UNIQUE, visitor_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL, phone CHAR(10) NOT NULL, number_of_visitors INT NOT NULL CHECK (number_of_visitors > 0),
  session_id INT NOT NULL, booking_date DATE NOT NULL, status ENUM('PENDING','CONFIRMED','CANCELLED','COMPLETED') NOT NULL DEFAULT 'CONFIRMED',
  address VARCHAR(255), special_requirements TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_booking_session FOREIGN KEY (session_id) REFERENCES sessions(id)
);

INSERT INTO events (name, location, description, contact) VALUES
('Shri Krishna Temple Darshan', 'Udupi, Karnataka, India', 'Advance darshan booking for Shri Krishna Temple.', '+91 820 252 1234');
INSERT INTO sessions (event_id, session_date, session_name, start_time, end_time, capacity, available_capacity, status) VALUES
(1,'2026-08-25','Morning Darshan','06:00:00','09:00:00',100,62,'AVAILABLE'),
(1,'2026-08-25','Afternoon Darshan','12:00:00','15:00:00',80,28,'AVAILABLE'),
(1,'2026-08-26','Morning Darshan','06:00:00','09:00:00',100,0,'FULL'),
(1,'2026-08-26','Evening Aarti','17:30:00','19:30:00',120,74,'AVAILABLE'),
(1,'2026-08-27','Morning Darshan','06:00:00','09:00:00',100,91,'AVAILABLE');
INSERT INTO bookings (booking_id, visitor_name, email, phone, number_of_visitors, session_id, booking_date, status) VALUES
('BK20260817001','Lenson Fernandes','lenson@example.com','9876543210',3,1,'2026-08-17','CONFIRMED'),
('BK20260817002','Ananya Rao','ananya@example.com','9988776655',5,4,'2026-08-17','CONFIRMED');

-- Useful SELECT operations
SELECT * FROM events;
SELECT s.*, e.name AS event_name FROM sessions s JOIN events e ON e.id=s.event_id WHERE s.session_date='2026-08-25';
SELECT b.booking_id,b.visitor_name,b.phone,b.number_of_visitors,b.status,s.session_name,s.session_date FROM bookings b JOIN sessions s ON s.id=b.session_id;
-- UPDATE examples
UPDATE bookings SET visitor_name='Lenson F. Fernandes', number_of_visitors=2 WHERE booking_id='BK20260817001';
UPDATE bookings SET status='COMPLETED' WHERE booking_id='BK20260817001';
UPDATE sessions SET available_capacity=available_capacity-2 WHERE id=1 AND available_capacity>=2;
-- DELETE example (use only for a disposable/sample booking)
DELETE FROM bookings WHERE booking_id='BK20260817002';
