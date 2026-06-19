const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth");
const { getSettings, updateSettings } = require("../controllers/settingsController");

// GET  /api/settings        — public
router.get("/", getSettings);

// PUT  /api/admin/settings  — protected (registered in app.js under /api/admin)
router.put("/settings", protect, updateSettings);

module.exports = router;
