const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Profile picture storage
const profileStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'alumni-portal/profiles',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 400, height: 400, crop: 'fill', gravity: 'face' }],
  },
});

// Post image storage
const postStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'alumni-portal/posts',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
    transformation: [{ width: 1200, quality: 'auto' }],
  },
});

// Resume storage (PDF)
const resumeStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'alumni-portal/resumes',
    allowed_formats: ['pdf'],
    resource_type: 'raw',
  },
});

const fileFilter = (allowed) => (req, file, cb) => {
  const allowedTypes = allowed.split(',').map((t) => t.trim());
  if (allowedTypes.some((t) => file.mimetype.includes(t))) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid file type. Allowed: ${allowed}`), false);
  }
};

const uploadProfile = multer({
  storage: profileStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: fileFilter('image/jpeg, image/png, image/webp'),
});

const uploadPostImage = multer({
  storage: postStorage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: fileFilter('image/jpeg, image/png, image/webp, image/gif'),
});

const uploadResume = multer({
  storage: resumeStorage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: fileFilter('application/pdf'),
});

const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  } catch (error) {
    console.error('Cloudinary delete error:', error);
  }
};

module.exports = { uploadProfile, uploadPostImage, uploadResume, deleteFromCloudinary };



/*
===========================================
FILE: Cloudinary + Multer Config (cloudinary.js)
===========================================

🔹 PURPOSE:
This file handles:
- File uploads (images, PDFs)
- Storage on Cloudinary (cloud storage)
- File validation (type + size)
- File deletion from Cloudinary

-------------------------------------------
🔹 WHAT IS MULTER?
-------------------------------------------

Multer is a middleware used in Express to handle "multipart/form-data".

Used when:
- Forms contain files (images, PDFs, etc.)

Normal express.json():
- Cannot handle files

Multer:
- Parses incoming request
- Extracts file data
- Stores file (locally or cloud)

-------------------------------------------
🔹 HOW MULTER WORKS
-------------------------------------------

Flow:
Client sends request (form-data with file)
   ↓
Multer middleware intercepts request
   ↓
Extracts file
   ↓
Stores file (disk or cloud)
   ↓
Adds file info to:
   req.file (single file)
   req.files (multiple files)
   ↓
Passes control to controller

-------------------------------------------
🔹 MULTER SYNTAX
-------------------------------------------

Basic:
multer({
  storage: storageConfig,
  limits: { fileSize: size },
  fileFilter: function
})

Used with:
.single('field') → one file
.array('field') → multiple files

-------------------------------------------
🔹 WHAT IS CLOUDINARY?
-------------------------------------------

Cloudinary is a cloud-based media storage service.

Used for:
- Storing images, videos, PDFs
- Optimizing and transforming media
- Delivering media via CDN

Why not store locally?
- Server storage is limited
- Not scalable
- Difficult in production

Cloudinary solves:
- Storage
- Optimization
- Fast delivery

-------------------------------------------
🔹 HOW CLOUDINARY WORKS
-------------------------------------------

1. File uploaded from client
2. Sent to Cloudinary
3. Cloudinary stores file
4. Returns:
   - URL
   - public_id
5. URL stored in database
6. Used later to display file

-------------------------------------------
🔹 CLOUDINARY CONFIG
-------------------------------------------

cloudinary.config({
  cloud_name,
  api_key,
  api_secret
})

- Credentials come from environment variables
- Used to authenticate API requests

-------------------------------------------
🔹 MULTER + CLOUDINARY INTEGRATION
-------------------------------------------

Using:
CloudinaryStorage (from multer-storage-cloudinary)

Purpose:
- Directly upload files to Cloudinary (no local storage)

Flow:
Client → Multer → Cloudinary → URL → Controller

-------------------------------------------
🔹 STORAGE CONFIGURATION
-------------------------------------------

Different storage for different file types:

1. profileStorage
- Folder: alumni-portal/profiles
- Image resize: 400x400
- Focus: face (gravity: face)

2. postStorage
- Folder: alumni-portal/posts
- Larger size (1200px)
- Auto quality optimization

3. resumeStorage
- Folder: alumni-portal/resumes
- Only PDF allowed
- resource_type: 'raw' (for non-image files)

-------------------------------------------
🔹 TRANSFORMATION (IMPORTANT)
-------------------------------------------

Example:
width: 400, height: 400, crop: 'fill', gravity: 'face'

Meaning:
- Resize image
- Crop to fit
- Focus on face

Why useful?
- Optimized images
- Consistent UI
- Better performance

-------------------------------------------
🔹 FILE FILTER (CUSTOM VALIDATION)
-------------------------------------------

fileFilter()

Purpose:
- Restrict allowed file types

How it works:
- Checks file.mimetype
- If allowed → accept
- Else → reject with error

Example:
'image/jpeg, image/png'

-------------------------------------------
🔹 FILE SIZE LIMIT
-------------------------------------------

limits: { fileSize: ... }

- Prevents large file uploads
- Improves performance and security

-------------------------------------------
🔹 DELETE FROM CLOUDINARY
-------------------------------------------

cloudinary.uploader.destroy(publicId)

Purpose:
- Deletes file from Cloudinary

publicId:
- Unique identifier of file

resource_type:
- 'image' (default)
- 'raw' (for PDFs)

-------------------------------------------
🔹 FLOW IN YOUR PROJECT
-------------------------------------------

Upload:
Client → Route → Multer → Cloudinary → Controller → DB

Delete:
Controller → deleteFromCloudinary → Cloudinary API

-------------------------------------------
🔹 IMPORTANT FOR INTERVIEW
-------------------------------------------

- Multer handles file parsing
- Cloudinary handles storage
- multer-storage-cloudinary connects both

Key terms:
- multipart/form-data
- req.file
- public_id
- CDN delivery

-------------------------------------------
🔹 REAL-WORLD USE CASE
-------------------------------------------

Used in:
- Instagram (image upload)
- LinkedIn (profile + resume)
- Any SaaS app with file upload

-------------------------------------------
🔹 SUMMARY
-------------------------------------------

Multer:
→ Handles file input from client

Cloudinary:
→ Stores and delivers files

Together:
→ Complete file upload system
*/

/*
-------------------------------------------
🔹 HIGHER-ORDER FUNCTION (FUNCTION RETURNING FUNCTION)
-------------------------------------------

fileFilter = (allowed) => (req, file, cb) => { ... }

This is a function that RETURNS another function.

Breakdown:
- First function takes: allowed (string of allowed types)
- Returns another function → used by multer

Why used?
- To create dynamic/custom file filters
- We pass different allowed types for profile, post, resume

This pattern is called:
→ Higher-Order Function

-------------------------------------------
🔹 TWO SETS OF BRACKETS (CURRYING CONCEPT)
-------------------------------------------

(allowed) => (req, file, cb) => { ... }

Why 2 brackets?

1st bracket → input configuration
2nd bracket → actual middleware function

Think like:
fileFilter('image/png') → returns a function
That returned function is used by multer

This is also related to:
→ Currying (breaking function into steps)

-------------------------------------------
🔹 ARROW FUNCTION CONCEPT
-------------------------------------------

Arrow functions:
() => { }

Used for:
- Short syntax
- Cleaner code
- No need for "function" keyword

Examples from code:

(allowed) => ...
(req, file, cb) => ...
(t) => t.trim()

-------------------------------------------
🔹 CALLBACK FUNCTION (cb)
-------------------------------------------

cb stands for "callback"

In multer:
cb(error, success)

Usage:
- cb(null, true) → accept file
- cb(error, false) → reject file

Meaning:
- null → no error
- true → file is valid

-------------------------------------------
🔹 ARRAY METHODS USED
-------------------------------------------

1. split(',')
- Converts string → array

Example:
"image/png, image/jpeg"
→ ['image/png', 'image/jpeg']

-------------------------------------------

2. map()
- Transforms each element

(t) => t.trim()

Removes extra spaces from each type

-------------------------------------------

3. some()
- Checks if ANY element satisfies condition

allowedTypes.some((t) => file.mimetype.includes(t))

Meaning:
- If any allowed type matches → return true

-------------------------------------------
🔹 STRING METHOD
-------------------------------------------

includes()

file.mimetype.includes(t)

Checks:
- Does mimetype contain allowed type?

Example:
'image/png'.includes('png') → true

-------------------------------------------
🔹 CLOSURE CONCEPT (VERY IMPORTANT)
-------------------------------------------

Inner function uses "allowed" from outer function.

Even after outer function finishes,
inner function REMEMBERS allowed.

This is called:
→ Closure

-------------------------------------------
🔹 FLOW OF fileFilter
-------------------------------------------

1. fileFilter('image/png, image/jpeg') called
2. Returns a function (req, file, cb)
3. Multer calls that function
4. File type checked
5. cb() decides accept/reject

-------------------------------------------
🔹 IMPORTANT FOR INTERVIEW
-------------------------------------------

Concepts used in just one function:
- Higher-order function
- Arrow functions
- Callback function
- Closures
- Array methods (map, some)
- String methods (includes)

This is a very good example of:
→ Real-world JavaScript usage*/