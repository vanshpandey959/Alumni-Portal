const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['student', 'alumni']).withMessage('Invalid role'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.get('/me', protect, getMe);

module.exports = router;




/*
===========================================
FILE: Auth Routes (authRoutes.js)
===========================================

🔹 PURPOSE:
This file defines all authentication-related routes such as:
- User Registration
- User Login
- Get Current Logged-in User

It connects routes with controllers and applies validation + middleware.

-------------------------------------------
🔹 EXPRESS ROUTER (VERY IMPORTANT)
-------------------------------------------

Express Router is used to create modular, reusable route handlers.

Instead of writing all routes in one file (server.js), we split them into modules.

Example:
const router = express.Router();

Why use it?
1. Keeps code clean and organized
2. Separates concerns (auth routes, user routes, etc.)
3. Makes project scalable

Flow:
server.js → app.use('/api/auth', router)
→ router handles '/register', '/login', etc.

-------------------------------------------
🔹 MIDDLEWARE CONCEPT
-------------------------------------------

Middleware functions run before the final controller.

In this file:
- registerValidation & loginValidation → validation middleware
- protect → authentication middleware

Flow:
Request → Middleware → Controller → Response

Example:
router.get('/me', protect, getMe);

Here:
1. protect checks JWT token
2. If valid → getMe runs
3. If invalid → request blocked

-------------------------------------------
🔹 EXPRESS-VALIDATOR
-------------------------------------------

Used to validate incoming request data.

Example:
body('email').isEmail()

How it works:
1. Checks request body fields
2. If invalid → errors stored
3. Controller retrieves errors using:
   validationResult(req)

-------------------------------------------
🔹 ROUTES EXPLANATION
-------------------------------------------

1. POST /register
- Validates user input
- Calls register controller
- Used to create new user

2. POST /login
- Validates login credentials
- Calls login controller
- Returns JWT token

3. GET /me (Protected)
- Requires authentication
- Returns current logged-in user data

-------------------------------------------
🔹 OVERALL FLOW
-------------------------------------------

Client Request
   ↓
Route (authRoutes.js)
   ↓
Validation Middleware
   ↓
Auth Middleware (if protected)
   ↓
Controller (authController.js)
   ↓
Response sent to client

-------------------------------------------
🔹 KEY LEARNING
-------------------------------------------

- Router = modular routing system
- Middleware = control flow before controller
- Validation = ensures correct input
- Controllers = business logic
*/