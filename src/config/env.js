const dotenv = require("dotenv");
dotenv.config();

console.log("Variabel ENV terbaca:", process.env.DB_URI);

module.exports = {
  env: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 3000),
  dbUri: process.env.DB_URI || "mongodb://127.0.0.1:27017/wse_p8_test",
  logLevel: process.env.LOG_LEVEL || "info",
  // TAMBAHKAN BAGIAN INI:
  jwt: {
    secret: process.env.JWT_SECRET || "super-secret-key-123", // Backup jika .env lupa diisi
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  },
  cors: {
    origin: process.env.CORS_ORIGIN || "*",
  }
};