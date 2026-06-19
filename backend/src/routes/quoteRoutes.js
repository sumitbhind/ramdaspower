const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth");
const { getAll, create, updateStatus, remove } = require("../controllers/quoteController");

router.get("/", protect, getAll);
router.post("/", create);                          // public — from website form
router.patch("/:id/status", protect, updateStatus);
router.delete("/:id", protect, remove);

module.exports = router;
