// backend/middleware/errorHandler.js

function errorHandler(err, req, res, next) {
  console.error("🔥 SERVER ERROR:", err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || "Server Error",
  });
}

module.exports = errorHandler;