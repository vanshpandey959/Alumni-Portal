const { validationResult } = require('express-validator');
const User = require('../models/User');
const { sendTokenResponse } = require('../utils/generateToken');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, password, role, course, year, skills, company, jobRole, experience, linkedin, location, bio } = req.body;

    // Prevent registering as admin
    if (role === 'admin') {
      return res.status(403).json({ success: false, message: 'Cannot register as admin' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const userData = { name, email, password, role: role || 'student', location, bio };

    if (role === 'student') {
      userData.course = course;
      userData.year = year;
      userData.skills = skills ? skills.split(',').map((s) => s.trim()) : [];
    }

    if (role === 'alumni') {
      userData.company = company;
      userData.jobRole = jobRole;
      userData.experience = experience;
      userData.linkedin = linkedin;
    }

    const user = await User.create(userData);
    sendTokenResponse(user, 201, res, 'Registration successful');
  } catch (err) {
    next(err);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, message: 'Account deactivated. Contact admin.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    sendTokenResponse(user, 200, res, 'Login successful');
  } catch (err) {
    next(err);
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe };


/*
===========================================
FILE: Auth Controller (authController.js)
===========================================

🔹 PURPOSE:
This file contains the core authentication logic:
- User Registration
- User Login
- Get Current Logged-in User

This is where business logic is implemented.

-------------------------------------------
🔹 OVERALL FLOW
-------------------------------------------

Request
  ↓
Validation (express-validator)
  ↓
Controller Logic
  ↓
Database Interaction (User Model)
  ↓
Token Generation
  ↓
Response

-------------------------------------------
🔹 VALIDATION HANDLING
-------------------------------------------

validationResult(req)

Purpose:
- Collect validation errors from middleware

If errors exist:
- Return 400 with error array

-------------------------------------------
🔹 REGISTER FUNCTION
-------------------------------------------

Steps:

1. Validate input
2. Prevent admin registration
3. Check if email already exists
4. Prepare user data object
5. Add role-specific fields:
   - student → course, year, skills
   - alumni → company, jobRole, experience
6. Create user in database
7. Send token response

-------------------------------------------
🔹 ROLE-BASED DATA HANDLING
-------------------------------------------

Different fields for different roles:

Student:
- course, year, skills

Alumni:
- company, jobRole, experience, linkedin

This shows:
→ Dynamic object building based on role

-------------------------------------------
🔹 STRING → ARRAY CONVERSION
-------------------------------------------

skills.split(',').map(s => s.trim())

Purpose:
- Convert comma-separated string into array

Example:
"JS, React, Node"
→ ["JS", "React", "Node"]

Concepts used:
- split()
- map()
- trim()

-------------------------------------------
🔹 LOGIN FUNCTION
-------------------------------------------

Steps:

1. Validate input
2. Find user by email
3. Include password explicitly:
   select('+password')

4. Check:
   - User exists
   - User is active

5. Compare password:
   user.comparePassword(password)

6. If valid:
   → Send token response

-------------------------------------------
🔹 PASSWORD COMPARISON
-------------------------------------------

user.comparePassword(password)

- Custom method in User model
- Compares entered password with hashed password

Usually uses:
→ bcrypt (hashing library)

-------------------------------------------
🔹 SELECT('+password') (IMPORTANT)
-------------------------------------------

By default:
- Password is hidden in schema

.select('+password'):
- Explicitly includes password field

-------------------------------------------
🔹 getMe FUNCTION
-------------------------------------------

Purpose:
- Return current logged-in user

Uses:
req.user._id (from protect middleware)

-------------------------------------------
🔹 ERROR HANDLING (next)
-------------------------------------------

next(err)

Purpose:
- Pass error to global error handler middleware

Better than:
- Writing try-catch everywhere

-------------------------------------------
🔹 STATUS CODES USED
-------------------------------------------

200 → Success (login)
201 → Created (register)
400 → Bad request (validation, duplicate email)
401 → Unauthorized (invalid credentials)
403 → Forbidden (inactive user / admin restriction)

-------------------------------------------
🔹 IMPORTANT SECURITY FEATURES
-------------------------------------------

- No admin self-registration
- Password not exposed
- JWT-based authentication
- Active user check

-------------------------------------------
🔹 sendTokenResponse (REUSED)
-------------------------------------------

- Generates JWT
- Sends structured response

(Already explained in utils file)

-------------------------------------------
🔹 IMPORTANT FOR INTERVIEW
-------------------------------------------

- Full authentication flow
- Role-based data handling
- Password hashing + comparison
- JWT integration
- Clean error handling

-------------------------------------------
🔹 REAL-WORLD USE CASE
-------------------------------------------

Used in:
- Login systems
- Signup systems
- Profile-based platforms

-------------------------------------------
🔹 SUMMARY
-------------------------------------------

register:
→ Creates new user + returns token

login:
→ Authenticates user + returns token

getMe:
→ Returns current user data

Together:
→ Complete authentication system
 */