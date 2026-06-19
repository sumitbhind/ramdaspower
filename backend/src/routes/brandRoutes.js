const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth");
const { getAllBrands, getBrandBySlug, createBrand, updateBrand, deleteBrand } = require("../controllers/brandController");

router.get("/", getAllBrands);
router.get("/:slug", getBrandBySlug);
router.post("/", protect, createBrand);
router.put("/:id", protect, updateBrand);
router.delete("/:id", protect, deleteBrand);

module.exports = router;
