const MediaFile = require("../models/MediaFile");
const cloudinary = require("../config/cloudinary");

// GET /api/media?type=image|pdf|video|download&page=1
const getAll = async (req, res, next) => {
  try {
    const { type, page = 1, limit = 40, q, folder } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (folder) filter.folder = folder;
    if (q) filter.name = { $regex: q, $options: "i" };

    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      MediaFile.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).select("-__v"),
      MediaFile.countDocuments(filter),
    ]);

    return res.status(200).json({
      status: "success",
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data,
    });
  } catch (error) { next(error); }
};

// POST /api/media  — save media reference (called after upload)
const create = async (req, res, next) => {
  try {
    const { name, url, publicId, type, folder, mimeType, size, thumbnail, altText } = req.body;
    if (!url || !type) return res.status(400).json({ status: "error", message: "url and type are required" });
    const item = await MediaFile.create({ name, url, publicId, type, folder, mimeType, size, thumbnail, altText });
    return res.status(201).json({ status: "success", data: item });
  } catch (error) { next(error); }
};

// PUT /api/media/:id  — update metadata (name, altText)
const update = async (req, res, next) => {
  try {
    const { name, altText } = req.body;
    const item = await MediaFile.findByIdAndUpdate(req.params.id, { name, altText }, { new: true }).select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (error) { next(error); }
};

// DELETE /api/media/:id  — delete from DB + Cloudinary
const remove = async (req, res, next) => {
  try {
    const item = await MediaFile.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });

    // Delete from Cloudinary if publicId exists
    if (item.publicId) {
      const resourceType = item.type === "pdf" ? "raw" : "image";
      await cloudinary.uploader.destroy(item.publicId, { resource_type: resourceType }).catch(() => {});
    }

    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (error) { next(error); }
};

module.exports = { getAll, create, update, remove };
