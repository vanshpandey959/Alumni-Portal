const express = require('express');
const router = express.Router();
const { getUserProfile, updateProfile, uploadResume, getAllAlumni } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const { uploadProfile, uploadResume: uploadResumeMiddleware } = require('../utils/cloudinary');

router.get('/alumni', protect, getAllAlumni);
router.get('/profile/:id', protect, getUserProfile);
router.put('/profile/update', protect, uploadProfile.single('profilePicture'), updateProfile);
router.put('/resume', protect, authorize('alumni'), uploadResumeMiddleware.single('resume'), uploadResume);

module.exports = router;


/*
===========================================
FILE: User Routes (userRoutes.js)
===========================================

🔹 PURPOSE:
This file manages user-related functionalities such as:
- Viewing alumni list
- Viewing user profiles
- Updating profile details
- Uploading resume

-------------------------------------------
🔹 FEATURE BREAKDOWN
-------------------------------------------

1. GET /alumni
- Fetch all alumni users
- Used for networking / browsing alumni

2. GET /profile/:id
- Get specific user profile using ID

3. PUT /profile/update
- Update logged-in user profile
- Includes profile image upload

4. PUT /resume
- Upload resume (only alumni allowed)

-------------------------------------------
🔹 FILE UPLOAD (MULTER + CLOUDINARY)
-------------------------------------------

uploadProfile.single('profilePicture')
uploadResumeMiddleware.single('resume')

These handle file uploads before controller runs.

-------------------------------------------
🔹 WHAT DOES .single() MEAN?
-------------------------------------------

.single(fieldName)

Purpose:
- Accepts ONLY ONE file from request

Example:
.single('profilePicture')

Meaning:
- Client must send file with key "profilePicture"
- Only one file will be processed

After processing:
- File data is available in:
  req.file

-------------------------------------------
🔹 TYPES OF FILE UPLOAD METHODS
-------------------------------------------

1. .single('field')
- Upload one file

2. .array('field', maxCount)
- Upload multiple files

3. .fields([{ name: 'field1' }, { name: 'field2' }])
- Upload multiple fields with different names

-------------------------------------------
🔹 WHY USED HERE?
-------------------------------------------

- Profile → only one image needed
- Resume → only one document needed

So .single() is best choice.

-------------------------------------------
🔹 MIDDLEWARE FLOW (WITH FILE UPLOAD)
-------------------------------------------

Example:
PUT /profile/update

Flow:
Request
  ↓
protect (authentication)
  ↓
uploadProfile.single() (file handling)
  ↓
updateProfile (controller)
  ↓
Response

-------------------------------------------
🔹 ROLE-BASED ACCESS
-------------------------------------------

- Resume upload → only alumni allowed
- Other routes → any authenticated user

-------------------------------------------
🔹 ALIASING (IMPORTANT JS CONCEPT)
-------------------------------------------

uploadResume: uploadResumeMiddleware

Purpose:
- Rename imported variable

Reason:
- Avoid name conflict with controller (uploadResume)

-------------------------------------------
🔹 ROUTE PARAMETERS
-------------------------------------------

/profile/:id

- Used to fetch specific user
- Access via:
  req.params.id

-------------------------------------------
🔹 IMPORTANT FOR INTERVIEW
-------------------------------------------

- Shows integration of file upload with backend
- Demonstrates:
  - Multer usage
  - Cloudinary integration
  - Middleware chaining
- .single() is a commonly asked concept

-------------------------------------------
🔹 REAL-WORLD USE CASE
-------------------------------------------

Used in:
- LinkedIn (profile + resume upload)
- Job portals
- College alumni platforms

Users:
- Update profile
- Upload resume
- Explore alumni
*/