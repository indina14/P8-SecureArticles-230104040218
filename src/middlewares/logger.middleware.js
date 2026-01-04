const logger = require("../utils/logger");
const { v4: uuidv4 } = require("uuid");

const requestLogger = (req, res, next) => {
  // Pastikan ini adalah fungsi yang menerima (req, res, next)
  const correlationId = req.headers["x-correlation-id"] || uuidv4();
  req.headers["x-correlation-id"] = correlationId;

  logger.info({
    message: "Incoming Request",
    method: req.method,
    path: req.path,
    cid: correlationId,
  });

  next(); // <--- Bagian ini yang krusial
};

module.exports = requestLogger; // <--- PASTIKAN TIDAK PAKAI KURUNG KURAWAL {}