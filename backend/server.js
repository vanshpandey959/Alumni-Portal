const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));
app.use('/api/jobs', require('./routes/jobRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/messages', require('./routes/messageRoutes'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', message: 'Alumni Portal API Running' }));

// Global error handler
app.use(require('./middleware/errorHandler'));

// MongoDB connection + server start
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected');
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  })

module.exports = app;

// Notes for Understanding
// 🔹 1. Middleware (Core Concept)

// Middleware are functions that run between request and response.

// 👉 They can:

// Modify request (req)
// Modify response (res)
// End request
// Pass control using next()
// 🔹 2. app.use() (Very Important)

// app.use() is used to apply middleware globally or to specific routes.

// Types in your code:
// Global middleware → runs for all routes
// Route-specific middleware → runs only for given path

// Example:

// app.use(express.json());

// ➡️ Runs for every incoming request

// app.use('/api/auth', require('./routes/authRoutes'));

// ➡️ Runs only for /api/auth routes

// 🔹 3. Built-in Middleware (Express)
// ✅ express.json()
// Parses JSON request body
// Converts it into req.body

// 👉 Example:

// { "name": "Vansh" }

// ➡️ Accessible as:

// req.body.name
// ✅ express.urlencoded({ extended: true })
// Parses form data (HTML forms)
// Used when data comes from <form>

// 👉 extended: true

// Allows nested objects
// 🔹 4. Third-party Middleware
// ✅ cors()
// Enables Cross-Origin Requests
// Allows frontend (different port/domain) to talk to backend
// app.use(cors({
//   origin: process.env.CLIENT_URL || 'http://localhost:3000',
//   credentials: true,
// }));
// 🔹 5. Route Middleware (Modular Routing)
// app.use('/api/users', require('./routes/userRoutes'));

// 👉 Meaning:

// All routes inside userRoutes start with /api/users
// Keeps code modular and clean
// 🔹 6. Global Middleware

// These run for every request or at application level

// Examples in your code:
// cors()
// express.json()
// express.urlencoded()
// 🔹 7. Global Error Handler
// app.use(require('./middleware/errorHandler'));

// 👉 Special middleware that:

// Handles errors from all routes
// Prevents app crash
// Sends proper response

// ⚠️ Must be defined at the end

// 🔹 8. Health Check Route
// app.get('/api/health', ...)

// 👉 Used to:

// Check if server is running
// Used in deployment/monitoring
// 🔹 9. Mongoose (Database Connection)
// mongoose.connect(process.env.MONGO_URI)

// 👉 Purpose:

// Connect Node.js app to MongoDB database
// Flow:
// Try connecting
// If success → start server
// If fail → stop app
// 🔹 10. Server Start Logic
// app.listen(PORT)

// 👉 Starts backend server on given port

// 🔹 Overall Flow 🧠
// Request comes
// Passes through middleware (CORS, JSON parsing, etc.)
// Hits route (/api/...)
// Controller logic runs
// Response sent
// If error → handled by global error handler