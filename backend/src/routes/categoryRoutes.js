const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth");
const {
  getAllCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

// Public
router.get("/", getAllCategories);
router.get("/:slug", getCategoryBySlug);

// Admin protected
router.post("/", protect, createCategory);
router.put("/:id", protect, updateCategory);
router.delete("/:id", protect, deleteCategory);

module.exports = router;
