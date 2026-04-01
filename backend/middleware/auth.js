const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes — verify JWT
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    if (!req.user.isActive) {
      return res.status(403).json({ success: false, message: 'Account has been deactivated' });
    }

    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
};

// Authorize specific roles
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role '${req.user.role}' is not authorized to access this route`,
      });
    }
    next();
  };
};

module.exports = { protect, authorize };


/*
===========================================
FILE: Auth Middleware (auth.js)
===========================================

🔹 PURPOSE:
This file provides middleware for:
1. Authentication → Verify user using JWT
2. Authorization → Restrict access based on roles

-------------------------------------------
🔹 AUTHENTICATION FLOW (PROTECT)
-------------------------------------------

Steps:
1. Extract token from request headers
2. If token missing → 401 Unauthorized
3. Verify token using jwt.verify()
4. Decode user ID from token
5. Fetch user from database
6. Attach user to req.user
7. Allow request to continue (next())

-------------------------------------------
🔹 AUTHORIZATION HEADER FORMAT
-------------------------------------------

Authorization: Bearer <token>

Breakdown:
- "Bearer" → type of token
- "<token>" → actual JWT

Code:
startsWith('Bearer')
split(' ')[1] → extracts token

-------------------------------------------
🔹 JWT VERIFY
-------------------------------------------

jwt.verify(token, secret)

Purpose:
- Validates token authenticity
- Decodes payload (user ID)

If invalid/expired:
- Throws error → caught in catch block

-------------------------------------------
🔹 DATABASE FETCH
-------------------------------------------

User.findById(decoded.id)

Purpose:
- Get latest user data from DB

.select('-password'):
- Excludes password field
- Improves security

-------------------------------------------
🔹 EXTRA SECURITY CHECKS
-------------------------------------------

1. User not found:
→ Token may be valid but user deleted

2. isActive check:
→ Prevents banned/deactivated users from accessing system

-------------------------------------------
🔹 REQUEST OBJECT MODIFICATION
-------------------------------------------

req.user = user

Purpose:
- Pass user data to next middleware/controller

Used later as:
req.user.id
req.user.role

-------------------------------------------
🔹 ERROR HANDLING
-------------------------------------------

401 → No token / invalid token
403 → Valid user but restricted (inactive or no permission)

-------------------------------------------
🔹 AUTHORIZE FUNCTION
-------------------------------------------

authorize(...roles)

Purpose:
- Restrict routes based on user roles

Example:
authorize('admin', 'alumni')

-------------------------------------------
🔹 REST PARAMETER (REVISIT)
-------------------------------------------

...roles

- Collects multiple roles into array
- Example:
  authorize('admin', 'alumni')
  → roles = ['admin', 'alumni']

-------------------------------------------
🔹 HIGHER-ORDER FUNCTION (REVISIT)
-------------------------------------------

authorize returns another function

Why?
- Middleware needs (req, res, next)
- Outer function configures roles

-------------------------------------------
🔹 ROLE CHECK LOGIC
-------------------------------------------

roles.includes(req.user.role)

- Checks if user's role is allowed
- If not → 403 Forbidden

-------------------------------------------
🔹 FLOW OF REQUEST
-------------------------------------------

Client Request
   ↓
protect middleware
   ↓
Token verified
   ↓
User fetched
   ↓
authorize middleware
   ↓
Role checked
   ↓
Controller
   ↓
Response

-------------------------------------------
🔹 IMPORTANT FOR INTERVIEW
-------------------------------------------

- JWT used for stateless authentication
- Middleware ensures security before controller
- Difference:
  Authentication → Verify identity
  Authorization → Check permissions
- Use of closures in authorize()

-------------------------------------------
🔹 REAL-WORLD USE CASE
-------------------------------------------

Used in:
- Admin dashboards
- Secure APIs
- Role-based systems

Ensures:
- Only valid users access system
- Only authorized roles perform actions

-------------------------------------------
🔹 SUMMARY
-------------------------------------------

protect:
→ Verifies token + attaches user

authorize:
→ Checks role permissions

Together:
→ Complete access control system */