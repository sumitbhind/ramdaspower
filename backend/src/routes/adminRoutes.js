const express = require("express");
const router = express.Router();

const { login, getMe, changePassword, changeUsername, getDashboardStats, requestOtp, verifyOtp } = require("../controllers/adminController");
const { getAnalytics } = require("../controllers/analyticsController");
const { getAdminUsers, createAdminUser, updateAdminUser, toggleAdminUser, deleteAdminUser, resetAdminPassword } = require("../controllers/adminUserController");
const { updateSettings } = require("../controllers/settingsController");
const { getAllPanelItemsAdmin } = require("../controllers/panelItemController");
const { protect } = require("../middlewares/auth");

// POST /api/admin/login  (direct — legacy / fallback)
router.post("/login", login);

// POST /api/admin/request-otp  — Step 1: validate credentials + send OTP
router.post("/request-otp", requestOtp);

// POST /api/admin/verify-otp   — Step 2: verify OTP + return JWT
router.post("/verify-otp", verifyOtp);

// GET  /api/admin/me              (protected)
router.get("/me", protect, getMe);

// PUT  /api/admin/change-password (protected)
router.put("/change-password", protect, changePassword);

// PUT  /api/admin/change-username (protected)
router.put("/change-username", protect, changeUsername);

// PUT  /api/admin/settings        (protected)
router.put("/settings", protect, updateSettings);

// GET  /api/admin/panel-items     (protected — returns ALL items including inactive)
router.get("/panel-items", protect, getAllPanelItemsAdmin);

// GET  /api/admin/stats           (protected — dashboard overview stats)
router.get("/stats", protect, getDashboardStats);

// GET  /api/admin/analytics       (protected — full analytics data)
router.get("/analytics", protect, getAnalytics);

// ─── Admin User Management ────────────────────────────────────────────────────
router.get("/users",                    protect, getAdminUsers);
router.post("/users",                   protect, createAdminUser);
router.put("/users/:id",               protect, updateAdminUser);
router.patch("/users/:id/toggle",      protect, toggleAdminUser);
router.delete("/users/:id",            protect, deleteAdminUser);
router.post("/users/:id/reset-password", protect, resetAdminPassword);

module.exports = router;
