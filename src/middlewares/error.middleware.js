const logger = require("../utils/logger");

const errorMiddleware = (err, req, res, next) => {
  const cid = req.get("x-correlation-id") || "unknown";
  
  logger.error({
    msg: err.message,
    cid,
    path: req.path,
    method: req.method
  });

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  // Kita pakai res.status langsung dulu, jangan pakai utilitas lain
  return res.status(statusCode).json({
    success: false,
    message: message,
    cid: cid
  });
};

module.exports = errorMiddleware;