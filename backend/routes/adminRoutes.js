const express = require('express');
const router = express.Router();
const { getStats, getAllUsers, deleteUser, toggleUserStatus, deletePost } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.delete('/user/:id', deleteUser);
router.put('/user/:id/toggle', toggleUserStatus);
router.delete('/post/:id', deletePost);

module.exports = router;

/*===========================================
FILE: Admin Routes (adminRoutes.js)
===========================================

🔹 PURPOSE:
This file defines all admin-specific routes.
Only users with 'admin' role can access these routes.

Functionalities include:
- Viewing platform statistics
- Managing users (view, delete, activate/deactivate)
- Managing posts

-------------------------------------------
🔹 KEY CONCEPT: router.use()
-------------------------------------------

router.use(protect, authorize('admin'));

Purpose:
- Applies middleware globally to all routes defined after this line

Flow:
Every request → protect middleware → authorize('admin') → route handler

Meaning:
1. User must be authenticated (valid JWT)
2. User must have role = 'admin'

If any condition fails:
- Access is denied before reaching controller

Why this is powerful:
- Avoids repeating middleware in every route
- Cleaner and more maintainable code

-------------------------------------------
🔹 ROUTE BREAKDOWN
-------------------------------------------

1. GET /stats
- Fetches overall platform statistics
- Example: total users, posts, activity data

2. GET /users
- Returns list of all users
- Used for admin dashboard

3. DELETE /user/:id
- Deletes a specific user
- :id is a dynamic route parameter

4. PUT /user/:id/toggle
- Toggles user status (active ↔ inactive)
- Useful for banning/unbanning users

5. DELETE /post/:id
- Deletes a specific post

-------------------------------------------
🔹 ROUTE PARAMETERS
-------------------------------------------

:user/:id

- ':id' is a dynamic parameter
- Value is accessed using:
  req.params.id*/