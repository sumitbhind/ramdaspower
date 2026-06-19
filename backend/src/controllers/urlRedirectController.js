const UrlRedirect = require("../models/UrlRedirect");

const getAll = async (req, res, next) => {
  try {
    const data = await UrlRedirect.find().sort({ createdAt: -1 }).select("-__v");
    return res.status(200).json({ status: "success", data });
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { source, destination, type, isActive } = req.body;
    if (!source || !destination) return res.status(400).json({ status: "error", message: "source and destination are required" });
    const item = await UrlRedirect.create({ source, destination, type: Number(type) || 301, isActive });
    return res.status(201).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const { source, destination, type, isActive } = req.body;
    const item = await UrlRedirect.findByIdAndUpdate(
      req.params.id,
      { source, destination, type: Number(type) || 301, isActive },
      { new: true, runValidators: true }
    ).select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const item = await UrlRedirect.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (err) { next(err); }
};

module.exports = { getAll, create, update, remove };
