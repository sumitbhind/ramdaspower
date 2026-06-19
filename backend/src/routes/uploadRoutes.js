const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth");
const upload = require("../middlewares/upload");
const uploadPdfMiddleware = require("../middlewares/uploadPdf");
const { uploadImage, deleteImage, uploadPdf } = require("../controllers/uploadController");

// POST /api/admin/upload?folder=products   → upload single image (protected)
router.post("/", protect, upload.single("image"), uploadImage);

// POST /api/admin/upload/pdf?folder=pricelist → upload PDF (protected)
router.post("/pdf", protect, uploadPdfMiddleware.single("file"), uploadPdf);

// DELETE /api/admin/upload  { publicId }   → delete from cloudinary (protected)
router.delete("/", protect, deleteImage);

module.exports = router;
