const express = require("express");
const router = express.Router();
const systemController = require("../controllers/system.controller");

// Endpoint Health Check
router.get("/health", systemController.getHealth);

module.exports = router;