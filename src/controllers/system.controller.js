const { successResponse } = require("../utils/response");

/**
 * Controller untuk mengecek kesehatan sistem (Health Check)
 */
const getHealth = (req, res) => {
  const healthData = {
    status: "UP",
    uptime: process.uptime().toFixed(2) + " seconds",
    timestamp: new Date().toISOString(),
  };

  return successResponse(res, "System is healthy", healthData);
};

module.exports = {
  getHealth,
};