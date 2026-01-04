const app = require("./app");
const { port } = require("./config/env");
const connectDB = require("./config/db");
const logger = require("./utils/logger");

const startServer = async () => {
  try {
    // 1. Koneksi ke Database
    await connectDB();

    // 2. Jalankan Server
    app.listen(port, () => {
      logger.info(`Server is running on http://localhost:${port}`);
      logger.info(`API Documentation available at http://localhost:${port}/docs`);
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();