const express = require('express');
const router = express.Router();
const {
  createPost, getPosts, getPost, updatePost, deletePost,
  likePost, addComment, deleteComment,
} = require('../controllers/postController');
const { protect, authorize } = require('../middleware/auth');
const { uploadPostImage } = require('../utils/cloudinary');

router.get('/', protect, getPosts);
router.post('/', protect, authorize('alumni','admin'), uploadPostImage.single('image'), createPost);
router.get('/:id', protect, getPost);
router.put('/:id', protect, authorize('alumni', 'admin'), uploadPostImage.single('image'), updatePost);
router.delete('/:id', protect, deletePost);
router.post('/:id/like', protect, likePost);
router.post('/:id/comment', protect, addComment);
router.delete('/:id/comment/:commentId', protect, deleteComment);

module.exports = router;



/*===========================================
FILE: Post Routes (postRoutes.js)
===========================================

🔹 PURPOSE:
This file manages all social post-related features in the application.

Functionalities:
- Create, read, update, delete posts
- Like posts
- Add and delete comments
- Upload images with posts

-------------------------------------------
🔹 FEATURE DESIGN (SOCIAL SYSTEM)
-------------------------------------------

This module mimics a social media system:

- Posts → created by users (alumni/admin)
- Likes → engagement feature
- Comments → interaction feature

This makes the platform interactive.

-------------------------------------------
🔹 CLOUDINARY + MULTER (IMAGE UPLOAD)
-------------------------------------------

uploadPostImage.single('image')

Purpose:
- Handles file upload from client
- Stores image on Cloudinary (cloud storage)

Flow:
1. Client sends form-data with image
2. Multer processes file
3. File uploaded to Cloudinary
4. Image URL available in request
5. Controller stores URL in database

Why use Cloudinary?
- No need to store files on server
- Scalable and optimized image delivery

-------------------------------------------
🔹 MIDDLEWARE CHAINING (IMPORTANT)
-------------------------------------------

Example:
router.post('/', protect, authorize(...), uploadPostImage.single('image'), createPost);

Execution Order:
1. protect → verify user
2. authorize → check role
3. uploadPostImage → handle file upload
4. createPost → business logic

This shows how multiple middleware can be chained.

-------------------------------------------
🔹 ROUTE STRUCTURE (ADVANCED REST)
-------------------------------------------

Basic CRUD:
GET /            → Get all posts
POST /           → Create post
GET /:id         → Get single post
PUT /:id         → Update post
DELETE /:id      → Delete post

Additional Features:
POST /:id/like                 → Like a post
POST /:id/comment              → Add comment
DELETE /:id/comment/:commentId → Delete comment

-------------------------------------------
🔹 NESTED ROUTES
-------------------------------------------

/:id/comment/:commentId

Meaning:
- comment belongs to a specific post
- commentId identifies a specific comment inside that post

Used for:
- Precise operations on nested data

-------------------------------------------
🔹 AUTHORIZATION DESIGN
-------------------------------------------

- Create/Update Post → Only alumni and admin
- Delete Post → Controlled in controller (owner/admin logic)
- Like/Comment → Any logged-in user

-------------------------------------------
🔹 CONTROLLER-LEVEL LOGIC
-------------------------------------------

Some routes (like deletePost, deleteComment) don’t use authorize middleware.

Reason:
- Logic depends on:
  - Post owner
  - Comment owner
  - Admin

Handled inside controller for flexibility.

-------------------------------------------
🔹 FLOW OF REQUEST
-------------------------------------------

Client Request
   ↓
Route (postRoutes.js)
   ↓
protect (authentication)
   ↓
authorize (if required)
   ↓
file upload middleware (if image present)
   ↓
Controller (postController.js)
   ↓
Response

-------------------------------------------
🔹 IMPORTANT FOR INTERVIEW
-------------------------------------------

- Demonstrates real-world backend design (social features)
- Shows:
  - Middleware chaining
  - File upload handling
  - Nested routes
  - Role + ownership-based authorization

-------------------------------------------
🔹 REAL-WORLD USE CASE
-------------------------------------------

Similar to:
- LinkedIn posts
- Facebook posts
- Instagram captions + comments

Users:
- Create posts
- Like and comment
- Upload images

Admins:
- Moderate content*/