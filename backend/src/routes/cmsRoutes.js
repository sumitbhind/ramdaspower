const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth");
const { getCMSPage, updateCMSPage } = require("../controllers/cmsPageController");

router.get("/:section", getCMSPage);
router.put("/:section", protect, updateCMSPage);

module.exports = router;
