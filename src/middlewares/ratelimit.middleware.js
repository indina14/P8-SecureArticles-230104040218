const rateLimit = require('express-rate-limit');

/**
 * Konfigurasi pembatasan request (Rate Limiting)
 * Untuk mencegah serangan Brute Force atau Spamming
 */
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 100, // Maksimal 100 request per IP dalam 15 menit
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes'
  },
  standardHeaders: true, // Kembalikan info rate limit di header `RateLimit-*`
  legacyHeaders: false, // Matikan header `X-RateLimit-*` yang sudah lama
});

// WAJIB: Ekspor dalam objek agar { generalLimiter } di app.js tidak undefined
module.exports = {
  generalLimiter
};