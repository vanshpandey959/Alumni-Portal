const express = require('express');
const router = express.Router();
const { createJob, getJobs, getJob, deleteJob, updateJob } = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, getJobs);
router.post('/', protect, authorize('alumni','admin'), createJob);
router.get('/:id', protect, getJob);
router.put('/:id', protect, authorize('alumni', 'admin'), updateJob);
router.delete('/:id', protect, deleteJob);

module.exports = router;


/* 
===========================================
FILE: Job Routes (jobRoutes.js)
===========================================

🔹 PURPOSE:
This file handles all job-related operations in the system.

Functionalities:
- View all jobs
- View single job
- Create job (only alumni)
- Update job (alumni + admin)
- Delete job (any authenticated user → controlled in controller)

-------------------------------------------
🔹 ROLE-BASED ACCESS DESIGN
-------------------------------------------

Roles used:
- student → can view jobs
- alumni → can create and update jobs
- admin → can update jobs

Access Breakdown:

GET /           → Any logged-in user
GET /:id        → Any logged-in user

POST /          → Only alumni
PUT /:id        → Alumni + Admin

DELETE /:id     → Protected only (logic handled in controller)

-------------------------------------------
🔹 MULTIPLE ROLES IN AUTHORIZATION
-------------------------------------------

authorize('alumni', 'admin')

Purpose:
- Allows multiple roles to access same route

Meaning:
- If user.role is either 'alumni' OR 'admin' → access granted

This is useful when:
- Different roles share similar permissions

-------------------------------------------
🔹 CONTROLLER-LEVEL AUTHORIZATION
-------------------------------------------

DELETE /:id does not use authorize middleware.

Reason:
- Authorization logic is handled inside controller

Example logic:
- Only job owner OR admin can delete

Why this approach?
- More flexible for complex conditions
- Cannot be handled by simple role check

-------------------------------------------
🔹 ROUTE STRUCTURE (RESTFUL)
-------------------------------------------

GET /            → Get all jobs
POST /           → Create new job
GET /:id         → Get single job
PUT /:id         → Update job
DELETE /:id      → Delete job

Follows REST API conventions.

-------------------------------------------
🔹 DYNAMIC ROUTES
-------------------------------------------

/:id

- Used to identify a specific job
- Extracted using:
  req.params.id

-------------------------------------------
🔹 MIDDLEWARE FLOW
-------------------------------------------

For protected routes:

Request
  ↓
protect (JWT verification)
  ↓
authorize (if applied)
  ↓
Controller
  ↓
Response

-------------------------------------------
🔹 IMPORTANT DESIGN DECISION
-------------------------------------------

Why alumni can create jobs?

Because:
- Alumni are typically working professionals
- They post job opportunities for students

This reflects real-world platform logic.

-------------------------------------------
🔹 IMPORTANT FOR INTERVIEW
-------------------------------------------

- Shows advanced RBAC (Role-Based Access Control)
- Demonstrates:
  - Multiple role authorization
  - Controller-level permission logic
- Clear REST API design

-------------------------------------------
🔹 REAL-WORLD USE CASE
-------------------------------------------

Used in:
- College placement portals
- Alumni networking platforms
- Job boards (LinkedIn-like systems)

Students → View jobs
Alumni → Post jobs
Admin → Manage everything
*/