const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth");
const {
  getAllProducts,
  getProductsByGroupSlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// Public
router.get("/", getAllProducts);
router.get("/item/:id", getProductById);
router.get("/:categorySlug/:groupSlug", getProductsByGroupSlug);

// Admin protected
router.post("/", protect, createProduct);
router.put("/:id", protect, updateProduct);
router.delete("/:id", protect, deleteProduct);

module.exports = router;
