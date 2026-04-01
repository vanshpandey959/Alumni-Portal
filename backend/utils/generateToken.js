const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

const sendTokenResponse = (user, statusCode, res, message = 'Success') => {
  const token = generateToken(user._id);

  const userData = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    profilePicture: user.profilePicture,
    bio: user.bio,
    location: user.location,
    // Student fields
    course: user.course,
    year: user.year,
    skills: user.skills,
    // Alumni fields
    company: user.company,
    jobRole: user.jobRole,
    experience: user.experience,
    linkedin: user.linkedin,
    resume: user.resume,
    createdAt: user.createdAt,
  };

  res.status(statusCode).json({
    success: true,
    message,
    token,
    user: userData,
  });
};

module.exports = { generateToken, sendTokenResponse };

/*
===========================================
FILE: Token Utility (tokenUtils.js)
===========================================

🔹 PURPOSE:
This file is responsible for:
- Generating JWT tokens
- Sending structured response with token + user data

It centralizes authentication response logic.

-------------------------------------------
🔹 JWT SIGN METHOD (CORE)
-------------------------------------------

jwt.sign(payload, secret, options)

Used to create a token.

Parameters:
1. payload → data to store inside token
   Example: { id }

2. secret → private key (JWT_SECRET)
   Used to sign and verify token

3. options:
   expiresIn → token validity duration

-------------------------------------------
🔹 TOKEN GENERATION FLOW
-------------------------------------------

User logs in/registers
   ↓
generateToken(user._id)
   ↓
JWT created with user ID
   ↓
Token sent to client

Client uses this token for future requests.

-------------------------------------------
🔹 ENVIRONMENT VARIABLES
-------------------------------------------

process.env.JWT_SECRET
process.env.JWT_EXPIRE

Purpose:
- Keep sensitive data secure
- Avoid hardcoding secrets

Fallback:
'7d' used if JWT_EXPIRE not defined

-------------------------------------------
🔹 WHY ONLY ID IN TOKEN?
-------------------------------------------

Only storing:
{ id }

Reason:
- Keep token small
- Avoid exposing sensitive data
- Fetch fresh user data from DB when needed

-------------------------------------------
🔹 sendTokenResponse FUNCTION
-------------------------------------------

Purpose:
- Standardize API response after login/register
- Avoid repeating same code in controllers

Steps:
1. Generate token
2. Extract user data
3. Send response

-------------------------------------------
🔹 DATA FILTERING (IMPORTANT)
-------------------------------------------

Instead of sending full user object:
- Only selected fields are sent

Why?
- Security (no password, sensitive data)
- Cleaner API response
- Better frontend handling

-------------------------------------------
🔹 DEFAULT PARAMETER (JS CONCEPT)
-------------------------------------------

message = 'Success'

If no message passed:
- Default value is used

-------------------------------------------
🔹 RESPONSE STRUCTURE
-------------------------------------------

{
  success: true,
  message: "...",
  token: "...",
  user: { ... }
}

Benefits:
- Consistent API format
- Easy frontend integration

-------------------------------------------
🔹 FLOW OF AUTH RESPONSE
-------------------------------------------

Controller
   ↓
Calls sendTokenResponse()
   ↓
Token generated
   ↓
User data structured
   ↓
Response sent to client

-------------------------------------------
🔹 IMPORTANT FOR INTERVIEW
-------------------------------------------

- jwt.sign() creates token
- Only ID stored in token (best practice)
- Use of environment variables for security
- Centralized response handling improves code quality

-------------------------------------------
🔹 REAL-WORLD USE CASE
-------------------------------------------

Used in:
- Login API
- Registration API

After login:
- Token returned
- Frontend stores token
- Used for authenticated requests

-------------------------------------------
🔹 SUMMARY
-------------------------------------------

generateToken:
→ Creates JWT

sendTokenResponse:
→ Sends token + user data in structured format

Together:
→ Complete authentication response system
*/