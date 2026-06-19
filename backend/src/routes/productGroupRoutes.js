const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth");
const {
  getAllProductGroups,
  getProductGroupBySlug,
  createProductGroup,
  updateProductGroup,
  deleteProductGroup,
} = require("../controllers/productGroupController");

// Public
router.get("/", getAllProductGroups);
router.get("/:categorySlug/:groupSlug", getProductGroupBySlug);

// Admin protected
router.post("/", protect, createProductGroup);
router.put("/:id", protect, updateProductGroup);
router.delete("/:id", protect, deleteProductGroup);

module.exports = router;
