/**
 * Handler untuk route yang tidak ditemukan
 */
const notFoundMiddleware = (req, res, next) => {
  // Langsung kirim respon di sini, jangan panggil fungsi lain dulu
  return res.status(404).json({
    success: false,
    message: `Route Not Found - ${req.originalUrl}`
  });
};

module.exports = notFoundMiddleware;