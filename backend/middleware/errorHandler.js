const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    message = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`;
    statusCode = 400;
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    message = Object.values(err.errors).map((e) => e.message).join(', ');
    statusCode = 400;
  }

  // Mongoose cast error (invalid ObjectId)
  if (err.name === 'CastError') {
    message = `Invalid ${err.path}: ${err.value}`;
    statusCode = 400;
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    message = 'Invalid token';
    statusCode = 401;
  }
  if (err.name === 'TokenExpiredError') {
    message = 'Token expired';
    statusCode = 401;
  }

  console.error(`[ERROR] ${statusCode} - ${message}`, process.env.NODE_ENV === 'development' ? err.stack : '');

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;



/*👉 This is a Global Error Handling Middleware in Express.

It catches all errors in your app
Prevents server crashes
Sends a clean, structured response
🔹 2. Special Middleware Signature ⭐
(err, req, res, next)

👉 Important:

4 parameters = Error middleware
Express automatically recognizes it as an error handler

1. Where does the message come from?

At the start:

let statusCode = err.statusCode || 500;
let message = err.message || 'Internal Server Error';

👉 Meaning:

If you manually throw error → err.message is used
Otherwise → default message is shown
🔹 2. How each error overrides the message

Your middleware checks error type and rewrites the message.

✅ 1. Duplicate Key Error (MongoDB)
if (err.code === 11000)
📌 What happens internally:

MongoDB sends error like:

{
  "code": 11000,
  "keyValue": { "email": "test@gmail.com" }
}
📌 Your logic:
const field = Object.keys(err.keyValue)[0];
message = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`;
📌 Output:
{
  "success": false,
  "message": "Email already exists"
}

👉 Dynamic message based on field name ✔

✅ 2. Validation Error (Mongoose)
if (err.name === 'ValidationError')
📌 Error looks like:
{
  "errors": {
    "email": { "message": "Email is required" },
    "password": { "message": "Password must be 6 characters" }
  }
}
📌 Your logic:
message = Object.values(err.errors)
  .map((e) => e.message)
  .join(', ');
📌 Output:
{
  "success": false,
  "message": "Email is required, Password must be 6 characters"
}

👉 Multiple errors combined into one string ✔

✅ 3. Cast Error (Invalid ObjectId)
if (err.name === 'CastError')
📌 Happens when:

Wrong MongoDB ID:

/api/users/123abc
📌 Your logic:
message = `Invalid ${err.path}: ${err.value}`;
📌 Output:
{
  "success": false,
  "message": "Invalid userId: 123abc"
}

👉 Shows which field + wrong value ✔

✅ 4. JWT Invalid Token
if (err.name === 'JsonWebTokenError')
📌 Output:
{
  "success": false,
  "message": "Invalid token"
}

👉 Fixed custom message ✔

✅ 5. JWT Expired Token
if (err.name === 'TokenExpiredError')
📌 Output:
{
  "success": false,
  "message": "Token expired"
}

👉 Also fixed message ✔

🔹 3. Final Response Formation
res.status(statusCode).json({
  success: false,
  message,
  ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
});
📌 What happens here:
1. Status Code:
Sent using res.status(statusCode)
2. Message:
The final modified message is sent
3. Stack (only in dev):
...(condition && { stack: err.stack })

👉 If true:

{
  "stack": "error stack trace"
}

👉 If false:

Not included at all
🔹 4. Example Full Response (Production)
{
  "success": false,
  "message": "Email already exists"
}
🔹 5. Example Full Response (Development)
{
  "success": false,
  "message": "Email already exists",
  "stack": "Error: duplicate key error..."
}
🔹 6. Flow Summary 🧠
Error occurs
Comes into middleware (err)
Default message set
Checked for specific error types
Message modified accordingly
Final JSON response sent*/