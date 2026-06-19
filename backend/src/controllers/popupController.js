const Popup    = require("../models/Popup");
const cloudinary = require("../config/cloudinary");

const getAll = async (req, res, next) => {
  try {
    const filter = req.query.all === "true" ? {} : { isActive: true };
    const data = await Popup.find(filter).sort({ createdAt: -1 }).select("-__v");
    return res.status(200).json({ status: "success", data });
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const item = await Popup.create(req.body);
    return res.status(201).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const item = await Popup.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const item = await Popup.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    if (item.imagePublicId) await cloudinary.uploader.destroy(item.imagePublicId).catch(() => {});
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (err) { next(err); }
};

module.exports = { getAll, create, update, remove };
