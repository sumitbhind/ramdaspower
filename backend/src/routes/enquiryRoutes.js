const express = require("express");
const router = express.Router();

const {
  submitEnquiry,
  getAllEnquiries,
  updateEnquiryStatus,
} = require("../controllers/enquiryController");

const {
  enquiryValidationRules,
  handleValidationErrors,
} = require("../middlewares/validate");
const { protect } = require("../middlewares/auth");

// POST   /api/enquiry          → Submit new enquiry (save to DB + send email)
router.post(
  "/",
  enquiryValidationRules,
  handleValidationErrors,
  submitEnquiry
);

// GET    /api/enquiry          → Get all enquiries (admin only)
router.get("/", protect, getAllEnquiries);

// PATCH  /api/enquiry/:id/status → Update enquiry status (admin only)
router.patch("/:id/status", protect, updateEnquiryStatus);

module.exports = router;
