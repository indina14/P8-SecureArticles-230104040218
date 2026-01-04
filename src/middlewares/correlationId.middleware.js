const { v4: uuidv4 } = require("uuid");

/**
 * Middleware untuk menambahkan Correlation ID (CID) pada setiap request.
 * CID digunakan untuk melacak alur request di dalam log.
 */
const correlationIdMiddleware = (req, res, next) => {
  // Ambil dari header jika sudah ada (misal dari gateway), atau buat baru
  const cid = req.headers["x-correlation-id"] || uuidv4();
  
  // Simpan di objek request agar bisa diakses middleware lain/logger
  req.correlationId = cid;
  
  // Set di response header agar client tahu ID request-nya
  res.setHeader("x-correlation-id", cid);
  
  next();
};

module.exports = correlationIdMiddleware;