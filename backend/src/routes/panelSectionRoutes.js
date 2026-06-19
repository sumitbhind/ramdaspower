const express    = require("express");
const router     = express.Router();
const { protect } = require("../middlewares/auth");
const { getAllSections, createSection, deleteSection } = require("../controllers/panelSectionController");

router.get("/",       getAllSections);
router.post("/",      protect, createSection);
router.delete("/:id", protect, deleteSection);

module.exports = router;
