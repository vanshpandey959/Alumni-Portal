const express = require('express');
const router = express.Router();
const { createEvent, getEvents, deleteEvent, updateEvent } = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, getEvents);
router.post('/', protect, authorize('admin'), createEvent);
router.put('/:id', protect, authorize('admin'), updateEvent);
router.delete('/:id', protect, authorize('admin'), deleteEvent);

module.exports = router;


/*===========================================
FILE: Event Routes (eventRoutes.js)
===========================================

🔹 PURPOSE:
This file manages all event-related operations in the system.

Functionalities:
- Fetch all events (for logged-in users)
- Create new events (admin only)
- Update events (admin only)
- Delete events (admin only)

-------------------------------------------
🔹 ACCESS CONTROL DESIGN
-------------------------------------------

Two levels of access are implemented:

1. Logged-in Users:
- Can view events
- Route: GET /

2. Admin Only:
- Can create, update, delete events
- Routes: POST, PUT, DELETE

This ensures:
- General users can only consume data
- Admin controls data creation and modification

-------------------------------------------
🔹 ROUTE STRUCTURE DESIGN
-------------------------------------------

Base Route: /api/events

Endpoints:

GET /            → Get all events
POST /           → Create event
PUT /:id         → Update event
DELETE /:id      → Delete event

This follows RESTful API design principles.

-------------------------------------------
🔹 REST API CONCEPT
-------------------------------------------

REST (Representational State Transfer) is a standard way to design APIs.

Here:
- GET → Fetch data
- POST → Create new data
- PUT → Update existing data
- DELETE → Remove data

Same route ("/") is reused with different HTTP methods.

-------------------------------------------
🔹 MIDDLEWARE USAGE
-------------------------------------------

- protect → ensures user is authenticated (JWT verified)
- authorize('admin') → ensures user has admin role

Order matters:
protect runs first → then authorize

If authentication fails → request stops
If role check fails → request stops

-------------------------------------------
🔹 DIFFERENCE FROM adminRoutes.js
-------------------------------------------

adminRoutes.js:
- Uses router.use() to apply middleware globally

eventRoutes.js:
- Middleware is applied individually to each route

Reason:
- Different routes have different access levels
  (some for all users, some only for admin)

-------------------------------------------
🔹 ROUTE PARAMETERS
-------------------------------------------

/:id

- Used to identify a specific event
- Accessed via:
  req.params.id

-------------------------------------------
🔹 FLOW OF REQUEST
-------------------------------------------

Client Request
   ↓
Route (eventRoutes.js)
   ↓
protect middleware (authentication)
   ↓
authorize middleware (if required)
   ↓
Controller (eventController.js)
   ↓
Response

-------------------------------------------
🔹 IMPORTANT FOR INTERVIEW
-------------------------------------------

- Demonstrates role-based access control
- Shows RESTful API design
- Shows selective middleware usage
- Highlights difference between global vs route-level middleware

-------------------------------------------
🔹 REAL-WORLD USE CASE
-------------------------------------------

Used in:
- College event management systems
- Admin dashboards
- Ticket booking platforms

Admins manage events,
Users only view them*/