const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req) => {
    const folder = req.query.folder
      ? `ramdaspower/${req.query.folder}`
      : "ramdaspower/pdfs";
    return {
      folder,
      resource_type: "raw",
      allowed_formats: ["pdf"],
      format: "pdf",
    };
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed"), false);
  }
};

const uploadPdf = multer({
  storage,
  fileFilter,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB
});

module.exports = uploadPdf;
