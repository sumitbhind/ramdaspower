const cloudinary = require("../config/cloudinary");
const MediaFile  = require("../models/MediaFile");

// POST /api/admin/upload  — single image upload
const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ status: "error", message: "No file uploaded" });
    }

    const url      = req.file.path;
    const publicId = req.file.filename;
    const folder   = req.query.folder || "general";
    const name     = req.file.originalname || publicId;

    // Track in MediaFile (non-blocking — don't fail upload if save fails)
    MediaFile.create({ name, url, publicId, type: "image", folder, mimeType: req.file.mimetype, size: req.file.size || 0 })
      .catch((err) => console.error("[MEDIA] Failed to track image:", err.message));

    return res.status(200).json({
      status: "success",
      data: { url, publicId },
    });
  } catch (error) { next(error); }
};

// DELETE /api/admin/upload  — delete image from Cloudinary by publicId
const deleteImage = async (req, res, next) => {
  try {
    const { publicId } = req.body;
    if (!publicId) {
      return res.status(400).json({ status: "error", message: "publicId is required" });
    }
    await cloudinary.uploader.destroy(publicId);
    // Also remove from MediaFile if tracked
    await MediaFile.findOneAndDelete({ publicId }).catch(() => {});
    return res.status(200).json({ status: "success", message: "Deleted from Cloudinary" });
  } catch (error) { next(error); }
};

// POST /api/admin/upload/pdf  — single PDF upload
const uploadPdf = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ status: "error", message: "No PDF uploaded" });
    }

    const url       = req.file.path;
    const publicId  = req.file.filename;
    const folder    = req.query.folder || "pdfs";
    const name      = req.file.originalname || publicId;
    const mediaType = ["pdf", "download"].includes(req.query.mediaType) ? req.query.mediaType : "pdf";

    MediaFile.create({ name, url, publicId, type: mediaType, folder, mimeType: req.file.mimetype || "application/pdf", size: req.file.size || 0 })
      .catch((err) => console.error("[MEDIA] Failed to track PDF:", err.message));

    return res.status(200).json({
      status: "success",
      data: { url, publicId },
    });
  } catch (error) { next(error); }
};

module.exports = { uploadImage, deleteImage, uploadPdf };
